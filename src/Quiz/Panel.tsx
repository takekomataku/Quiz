import type { ReactNode } from 'react';
import { Paper, Typography, Box } from '@mui/material';

type PanelProps = {
    title: string;       // 見出しに表示するテキスト
    children: ReactNode; // 枠内に表示する中身（作問フォームや一覧など、任意のコンポーネント）
};

/**
 * 見出し＋枠線の共通レイアウト（MUI版）。
 * QuizAuthoring / QuizRunner の各画面はこの Panel で囲んで統一感を出す。
 *
 * 使用例：
 * <Panel title="問題を作る">
 *   <QuestionForm onAdd={...} />
 * </Panel>
 */
export function Panel({ title, children }: PanelProps) {
    return (
        <Paper
            variant="outlined"
            sx={{ p: 3, borderRadius: 2 }}
        >
            <Typography
                variant="h6"
                component="h2"
                sx={{
                    pb: 1.5,
                    mb: 2,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    fontWeight: 700,
                }}
            >
                {title}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {children}
            </Box>
        </Paper>
    );
}
