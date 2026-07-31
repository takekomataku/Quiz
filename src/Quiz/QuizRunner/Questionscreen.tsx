import { Box, Typography, Button, Stack, Alert } from '@mui/material';
import type { Question } from '../../datas/types';
import { Timer } from './Timer';

type QuestionScreenProps = {
    question: Question; // 現在出題中の問題
    questionNumber: number; // 1始まりの問題番号（表示用）
    totalQuestions: number;
    status: 'playing' | 'answered';
    selectedChoiceId: string | null; // 回答済みの場合に選んだ選択肢id（時間切れならnull）
    onSelect: (choiceId: string) => void; // 選択肢クリック時（F-4）
    onTimeout: () => void; // 制限時間切れ時（F-3）
    onNext: () => void; // 「次へ」クリック時（F-5、現時点ではreducer側は未実装）
};

/**
 * F-3/F-4: 出題画面。
 * Timer を内包し、選択肢クリックで即判定・解説表示・タイマー停止までを担当する。
 */
export function QuestionScreen({
    question,
    questionNumber,
    totalQuestions,
    status,
    selectedChoiceId,
    onSelect,
    onTimeout,
    onNext,
}: QuestionScreenProps) {
    const isAnswered = status === 'answered';
    const isCorrectChoice = (choiceId: string) => choiceId === question.correctChoiceId;
    const wasCorrect = isAnswered && selectedChoiceId !== null && isCorrectChoice(selectedChoiceId);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Stack direction="row"sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                    Q{questionNumber} / {totalQuestions}　カテゴリ: {question.category}
                </Typography>
                {/* T-2: 回答済み（isAnswered）の間はタイマーを止める */}
                <Timer
                    timeLimitSec={question.timeLimitSec}
                    resetKey={question.id}
                    isPaused={isAnswered}
                    onTimeout={onTimeout}
                />
            </Stack>

            <Typography variant="h6">{question.text}</Typography>

            <Stack spacing={1}>
                {question.choices.map((choice) => {
                    const isSelected = choice.id === selectedChoiceId;
                    const isThisTheCorrectChoice = isAnswered && isCorrectChoice(choice.id);

                    return (
                        <Button
                            key={choice.id}
                            variant={isSelected ? 'contained' : 'outlined'}
                            color={
                                isThisTheCorrectChoice
                                    ? 'success'
                                    : isAnswered && isSelected
                                      ? 'error'
                                      : 'primary'
                            }
                            disabled={isAnswered} // T-4: 回答済みなら選択肢を押せない
                            onClick={() => onSelect(choice.id)}
                            sx={{ justifyContent: 'flex-start' }}
                        >
                            {choice.label}
                        </Button>
                    );
                })}
            </Stack>

            {isAnswered && (
                <>
                    <Alert severity={wasCorrect ? 'success' : 'error'}>
                        {wasCorrect ? '正解！' : selectedChoiceId === null ? '時間切れ…不正解' : '不正解'}
                    </Alert>
                    <Typography color="text.secondary">{question.explanation}</Typography>
                    <Button variant="contained" onClick={onNext} sx={{ alignSelf: 'flex-end' }}>
                        次へ
                    </Button>
                </>
            )}
        </Box>
    );
}
