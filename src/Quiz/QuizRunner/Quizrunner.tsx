import { Typography } from '@mui/material';
import type { Question } from '../../datas/types';
import { Panel } from '../Panel';

type QuizRunnerProps = {
    questions: Question[]; // 出題対象となる問題一覧（App から渡される）
};

/**
 * プレイモード（F-2〜F-7）。
 * TODO:
 * - useReducer でクイズ進行の状態機械（idle/playing/answered/finished）を実装する
 * - StartScreen / QuestionScreen（Timerを内包） / ResultScreen をこの中で状態に応じて出し分ける
 */
export function QuizRunner({ questions }: QuizRunnerProps) {
    return (
        <Panel title="クイズに挑戦">
            <Typography color="text.secondary">
                TODO: 状態機械（useReducer）と StartScreen / QuestionScreen / ResultScreen をここに実装する
            </Typography>
            <Typography variant="body2" color="text.secondary">
                対象問題数: {questions.length}問
            </Typography>
        </Panel>
    );
}
