import type { Category } from '../../datas/types';

// スタート画面で選ぶ「出題カテゴリ」。全カテゴリ対象にする 'すべて' を追加した型。
export type CategoryFilter = 'すべて' | Category;

// スタート画面で選ぶ「出題順」。
export type OrderMode = '登録順' | 'シャッフル';

export type RunnerStatus = 'idle' | 'playing' | 'answered' | 'finished';

export type Answer = {
    questionId: string;
    choiceId: string | null;
    correct: boolean;
};

export type RunnerState = {
    status: RunnerStatus;
    order: string[]; // 出題順に並んだ問題idの配列（フィルタ・シャッフル済み）
    currentIndex: number; // 現在出題中の問題のインデックス（order基準）
    score: number;
    answers: Answer[];
    startedAt: number | null; // プレイ開始時刻（F-6の所要時間計算に使う）
    finishedAt: number | null; // 全問終了時刻
};

export type RunnerAction =
    | { type: 'START'; order: string[] } // スタート画面で決めた出題順を渡してプレイ開始
    | { type: 'SELECT'; choiceId: string; correct: boolean } // F-4: 選択肢クリック（正誤はQuizRunner側でquestionsを見て判定済みのものを渡す）
    | { type: 'TIMEOUT' } // F-3: 制限時間切れ
    | { type: 'NEXT' } // F-5で実装：次の問題 or 結果画面へ
    | { type: 'RESTART' }; // F-6で実装：最初から

export const initialRunnerState: RunnerState = {
    status: 'idle',
    order: [],
    currentIndex: 0,
    score: 0,
    answers: [],
    startedAt: null,
    finishedAt: null,
};

export function runnerReducer(state: RunnerState, action: RunnerAction): RunnerState {
    switch (action.type) {
        // F-2: スタート画面で選んだ設定（フィルタ後の出題順）を受け取り、プレイ開始
        case 'START':
            return {
                status: 'playing',
                order: action.order,
                currentIndex: 0,
                score: 0,
                answers: [],
                startedAt: Date.now(), // F-6: 所要時間計測の開始時刻
                finishedAt: null,
            };

        // F-4: 選択肢クリックで正誤判定し、answered状態へ遷移する
        case 'SELECT': {
            // T-4: 出題中（playing）以外からのSELECTは無視する＝二重回答を防止
            if (state.status !== 'playing') {
                return state;
            }
            const questionId = state.order[state.currentIndex];
            return {
                ...state,
                status: 'answered',
                score: action.correct ? state.score + 1 : state.score,
                answers: [...state.answers, { questionId, choiceId: action.choiceId, correct: action.correct }],
            };
        }

        // F-3: 制限時間切れで不正解扱いにし、answered状態へ遷移する
        case 'TIMEOUT': {
            // playing以外（すでに回答済み等）からのTIMEOUTは無視する
            if (state.status !== 'playing') {
                return state;
            }
            const questionId = state.order[state.currentIndex];
            return {
                ...state,
                status: 'answered',
                answers: [...state.answers, { questionId, choiceId: null, correct: false }],
            };
        }

        // F-5: 次の問題へ進む。最終問題の回答後なら結果画面（finished）へ遷移する
        case 'NEXT': {
            // 「次へ」は回答済み（answered）の時だけ有効
            if (state.status !== 'answered') {
                return state;
            }
            const isLastQuestion = state.currentIndex >= state.order.length - 1;
            if (isLastQuestion) {
                return { ...state, status: 'finished', finishedAt: Date.now() };
            }
            return { ...state, status: 'playing', currentIndex: state.currentIndex + 1 };
        }

        // F-6: 状態を初期化してidleに戻す（スタート画面からやり直し）
        case 'RESTART':
            return initialRunnerState;

        default:
            return state;
    }
}
