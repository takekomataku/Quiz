import { Typography } from '@mui/material';
import type { Question } from '../../datas/types';
import { Panel } from '../Panel';

type QuizAuthoringProps = {
    questions: Question[]; // 登録済みの問題一覧（App から渡される）
    onAdd: (question: Question) => void; // 新しい問題を親（App）に登録するためのコールバック
};

/**
 * 作問モード（F-1）。
 * TODO:
 * - QuestionForm（React Hook Form + Yup）を実装して onAdd に渡す
 * - QuestionList（登録済み一覧、map + key）を実装して questions を表示する
 */
export function QuizAuthoring({ questions }: QuizAuthoringProps) {
    return (
        <>
            <Panel title="問題を作る">
                <Typography color="text.secondary">
                    TODO: QuestionForm（React Hook Form + Yup）をここに実装する
                </Typography>
            </Panel>
            <Panel title={`登録済み: ${questions.length}問`}>
                <Typography color="text.secondary">
                    TODO: QuestionList（登録済み一覧）をここに実装する
                </Typography>
            </Panel>
        </>
    );
}
