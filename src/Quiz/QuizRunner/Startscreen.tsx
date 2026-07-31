import { useState } from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, Button, type SelectChangeEvent } from '@mui/material';
import type { CategoryFilter, OrderMode } from './Reducer';

type StartScreenProps = {
    // 「開始」が押された時に、選ばれたカテゴリと出題順を親（QuizRunner）へ伝える
    onStart: (categoryFilter: CategoryFilter, orderMode: OrderMode) => void;
};

/**
 * F-2: スタート画面。
 * 出題カテゴリ（すべて/JS/TS/React）と出題順（登録順/シャッフル）を選んで開始できる。
 */
export function StartScreen({ onStart }: StartScreenProps) {
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('すべて');
    const [orderMode, setOrderMode] = useState<OrderMode>('登録順');

    const handleCategoryChange = (event: SelectChangeEvent) => {
        setCategoryFilter(event.target.value as CategoryFilter);
    };

    const handleOrderChange = (event: SelectChangeEvent) => {
        setOrderMode(event.target.value as OrderMode);
    };

    const handleStartClick = () => {
        onStart(categoryFilter, orderMode);
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl fullWidth>
                <InputLabel id="category-filter-label">出題カテゴリ</InputLabel>
                <Select
                    labelId="category-filter-label"
                    label="出題カテゴリ"
                    value={categoryFilter}
                    onChange={handleCategoryChange}
                >
                    <MenuItem value="すべて">すべて</MenuItem>
                    <MenuItem value="JavaScript">JavaScript</MenuItem>
                    <MenuItem value="TypeScript">TypeScript</MenuItem>
                    <MenuItem value="React">React</MenuItem>
                </Select>
            </FormControl>

            <FormControl fullWidth>
                <InputLabel id="order-mode-label">出題順</InputLabel>
                <Select
                    labelId="order-mode-label"
                    label="出題順"
                    value={orderMode}
                    onChange={handleOrderChange}
                >
                    <MenuItem value="登録順">登録順</MenuItem>
                    <MenuItem value="シャッフル">シャッフル</MenuItem>
                </Select>
            </FormControl>

            <Button variant="contained" size="large" onClick={handleStartClick}>
                開始
            </Button>
        </Box>
    );
}
