// // App.tsx
// import JotaiTodo from "./components/ui/JotaiTodo";
// import MyThemeProvider from './MyThemeProvider'
// import JotaiCounter from "./components/ui/JotaiCounter";
// import { createStore, Provider } from 'jotai';
// import HookMemo from "./HookMemo";
// import HookDeferred from "./HookDeferred";
// import Panel from "./Quiz/Panel";


// function App() {
//     return (
//         <>
//           <Panel title="Jotai Todo">
//             <HookDeferred />
//           </Panel>
//         </>
//     );
// }

// export default App;
import { useState } from 'react';
import { Container, Typography, ToggleButtonGroup, ToggleButton, Stack } from '@mui/material';
import type { Question } from './datas/types';
import { questions as initialQuestions } from './datas/questions';
import { QuizAuthoring } from './Quiz/QuizAuthoring/ Quizauthoring ';
import { QuizRunner } from './Quiz/QuizRunner/Quizrunner';

type AppMode = 'authoring' | 'play';

/**
 * App の責務（設計書 §11 参照）：
 * - 問題データ（questions）の State を集約し、作問モード（追加）とプレイモード（出題）の
 *   両方に同じデータを橋渡しする
 * - 作問モード／プレイモードの切り替え（AppMode）を管理する
 *
 * クイズ進行そのもの（useReducer による状態機械）は QuizRunner の責務であり、
 * App はモードの切り替えとデータの受け渡しだけを行う。
 */
function App() {
    const [mode, setMode] = useState<AppMode>('authoring');
    const [questions, setQuestions] = useState<Question[]>(initialQuestions);

    // F-1: 作問フォームから新しい問題を登録する（子→親のリフトアップ）
    const handleAddQuestion = (newQuestion: Question) => {
        setQuestions((prev) => [...prev, newQuestion]);
    };

    // モード切替（作問 ⇔ プレイ）。null（選択解除）の場合は現在のモードを維持する。
    const handleModeChange = (e: React.MouseEvent<HTMLElement>, newMode: AppMode | null) => {
        if (newMode !== null) {
            setMode(newMode);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Stack spacing={3}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                    QuizArena
                </Typography>

                <ToggleButtonGroup value={mode} exclusive onChange={handleModeChange} fullWidth>
                    <ToggleButton value="authoring">問題を作る 🖊</ToggleButton>
                    <ToggleButton value="play">クイズに挑戦する 🎯</ToggleButton>
                </ToggleButtonGroup>

                {mode === 'authoring' ? (
                    <QuizAuthoring questions={questions} onAdd={handleAddQuestion} />
                ) : (
                    <QuizRunner questions={questions} />
                )}
            </Stack>
        </Container>
    );
}

export default App;
