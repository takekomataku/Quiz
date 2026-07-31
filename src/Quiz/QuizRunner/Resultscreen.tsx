import { Box, Typography, Button, Stack, Divider } from '@mui/material';
import type { Question } from '../../datas/types';
import type { Answer } from './Reducer';

type ResultScreenProps = {
    questions: Question[]; // 問題データ本体（復習リストで問題文・解説を表示するために必要）
    answers: Answer[]; // 回答履歴（順不同の可能性はないが、出題順に並んでいる想定）
    score: number;
    totalQuestions: number;
    durationMs: number | null; // 所要時間（startedAt〜finishedAtの差分。ミリ秒）
    onRestart: () => void; // 「もう一度」クリック時（F-6）
};

// ミリ秒を「n分n秒」の表示用文字列に変換する
function formatDuration(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return minutes > 0 ? `${minutes}分${seconds}秒` : `${seconds}秒`;
}

/**
 * F-6: 結果・復習画面。
 * 正答数・正答率・所要時間を表示し、間違えた問題だけを復習リストとして表示する。
 */
export function ResultScreen({
    questions,
    answers,
    score,
    totalQuestions,
    durationMs,
    onRestart,
}: ResultScreenProps) {
    const accuracyPercent = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

    // 誤答した回答だけを抽出（条件分岐）し、対応する問題データと紐づける
    const wrongAnswers = answers
        .filter((answer) => !answer.correct)
        .map((answer) => ({
            answer,
            question: questions.find((q) => q.id === answer.questionId),
        }))
        .filter((item): item is { answer: Answer; question: Question } => item.question !== undefined);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Stack direction="row" sx={{ justifyContent: 'space-around', textAlign: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {score} / {totalQuestions}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        正答数
                    </Typography>
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {accuracyPercent}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        正答率
                    </Typography>
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {durationMs !== null ? formatDuration(durationMs) : '-'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        所要時間
                    </Typography>
                </Box>
            </Stack>

            <Divider />

            <Typography variant="h6">復習リスト</Typography>

            {wrongAnswers.length === 0 ? (
                <Typography color="text.secondary">
                    間違えた問題はありませんでした。おめでとうございます！
                </Typography>
            ) : (
                <Stack spacing={2}>
                    {wrongAnswers.map(({ answer, question }) => {
                        const selectedChoice = question.choices.find((c) => c.id === answer.choiceId);
                        const correctChoice = question.choices.find((c) => c.id === question.correctChoiceId);

                        return (
                            <Box
                                key={question.id}
                                sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}
                            >
                                <Typography variant="body2" color="text.secondary">
                                    カテゴリ: {question.category}
                                </Typography>
                                <Typography sx={{ fontWeight: 700, mt: 0.5 }}>{question.text}</Typography>
                                <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                                    あなたの回答: {selectedChoice ? selectedChoice.label : '（時間切れ）'}
                                </Typography>
                                <Typography variant="body2" color="success.main">
                                    正解: {correctChoice?.label}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {question.explanation}
                                </Typography>
                            </Box>
                        );
                    })}
                </Stack>
            )}

            <Button variant="contained" size="large" onClick={onRestart}>
                もう一度
            </Button>
        </Box>
    );
}
