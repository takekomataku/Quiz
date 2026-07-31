import { useReducer } from 'react';
import type { Question } from '../../datas/types';
import { Panel } from '../Panel';
import { StartScreen } from './Startscreen';
import { QuestionScreen } from './Questionscreen';
import { ResultScreen } from './Resultscreen';
import { runnerReducer, initialRunnerState, type CategoryFilter, type OrderMode } from './Reducer';

type QuizRunnerProps = {
    questions: Question[]; // 出題対象となる問題一覧（App から渡される）
};

// Fisher–Yates シャッフル（元の配列は変更せず、新しい配列を返す）
function shuffleQuestions(list: Question[]): Question[] {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

/**
 * プレイモード（F-2〜F-7）。
 * useReducer でクイズ進行の状態機械（idle/playing/answered/finished）を管理する。
 * F-1〜F-7 すべて実装済み（最初から最後まで通しでプレイできる）。
 */
export function QuizRunner({ questions }: QuizRunnerProps) {
    const [state, dispatch] = useReducer(runnerReducer, initialRunnerState);

    // F-2: スタート画面で選ばれたカテゴリ・出題順に沿って、出題する問題idの並びを組み立てる
    const handleStart = (categoryFilter: CategoryFilter, orderMode: OrderMode) => {
        const filtered =
            categoryFilter === 'すべて'
                ? questions
                : questions.filter((q) => q.category === categoryFilter);

        const ordered = orderMode === 'シャッフル' ? shuffleQuestions(filtered) : filtered;

        dispatch({ type: 'START', order: ordered.map((q) => q.id) });
    };

    // 現在出題中の問題を、idを手がかりに questions（データ本体）から引く
    const currentQuestionId = state.order[state.currentIndex];
    const currentQuestion = questions.find((q) => q.id === currentQuestionId);

    // 現在の問題に対する回答結果（answered状態の時だけ存在する）
    const currentAnswer = state.answers.find((a) => a.questionId === currentQuestionId);

    // F-4: 選択肢クリック。正誤はここ（questionsを参照できる場所）で判定し、結果をdispatchする
    const handleSelect = (choiceId: string) => {
        if (!currentQuestion) return;
        dispatch({
            type: 'SELECT',
            choiceId,
            correct: choiceId === currentQuestion.correctChoiceId,
        });
    };

    // F-3: 制限時間切れ
    const handleTimeout = () => {
        dispatch({ type: 'TIMEOUT' });
    };

    // F-5: 次の問題へ（最終問題なら reducer 側が finished に遷移させる）
    const handleNext = () => {
        dispatch({ type: 'NEXT' });
    };

    // F-6: 「もう一度」でスタート画面へ戻す
    const handleRestart = () => {
        dispatch({ type: 'RESTART' });
    };

    const durationMs =
        state.startedAt !== null && state.finishedAt !== null ? state.finishedAt - state.startedAt : null;

    return (
        <Panel title="クイズに挑戦">
            {state.status === 'idle' && <StartScreen onStart={handleStart} />}

            {(state.status === 'playing' || state.status === 'answered') && currentQuestion && (
                <QuestionScreen
                    question={currentQuestion}
                    questionNumber={state.currentIndex + 1}
                    totalQuestions={state.order.length}
                    status={state.status}
                    selectedChoiceId={currentAnswer?.choiceId ?? null}
                    onSelect={handleSelect}
                    onTimeout={handleTimeout}
                    onNext={handleNext}
                />
            )}

            {state.status === 'finished' && (
                <ResultScreen
                    questions={questions}
                    answers={state.answers}
                    score={state.score}
                    totalQuestions={state.order.length}
                    durationMs={durationMs}
                    onRestart={handleRestart}
                />
            )}
        </Panel>
    );
}
