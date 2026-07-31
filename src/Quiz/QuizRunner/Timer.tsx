import { useEffect, useRef, useState } from 'react';
import { Typography } from '@mui/material';

type TimerProps = {
    timeLimitSec: number; // 出題中の問題の制限時間
    resetKey: string; // これが変わるたびにカウントダウンをリセットする（問題のidを渡す想定）
    isPaused: boolean; // 回答済みならtrueにしてカウントダウンを止める（T-2）
    onTimeout: () => void; // 0秒に到達した時に呼ばれる
};

/**
 * F-3: 制限時間タイマー。
 * T-1: resetKey（問題id）が変わるたびに timeLimitSec へリセットされる
 * T-2: isPaused の間はカウントダウンを止め、0未満には進めない
 * T-3: setInterval は useEffect のクリーンアップで必ず解除する
 */
export function Timer({ timeLimitSec, resetKey, isPaused, onTimeout }: TimerProps) {
    const [secondsLeft, setSecondsLeft] = useState(timeLimitSec);
    const intervalIdRef = useRef<number | null>(null);

    // onTimeout を常に最新の関数で呼べるようにする（setInterval内のstale closureを避けるためuseRefで参照する）
    const onTimeoutRef = useRef(onTimeout);
    useEffect(() => {
        onTimeoutRef.current = onTimeout;
    }, [onTimeout]);

    // T-1: 問題が切り替わった（resetKeyが変わった）ら、残り時間をその問題の制限時間にリセットする
    useEffect(() => {
        setSecondsLeft(timeLimitSec);
    }, [resetKey, timeLimitSec]);

    // カウントダウン本体
    useEffect(() => {
        if (isPaused) {
            return; // T-2: 回答済みの間はタイマーを動かさない（intervalを作らない）
        }

        intervalIdRef.current = window.setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    // 0で止める。時間切れの通知は1回だけ行う。
                    if (intervalIdRef.current !== null) {
                        clearInterval(intervalIdRef.current);
                        intervalIdRef.current = null;
                    }
                    onTimeoutRef.current();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        // T-3: 問題切り替え・回答・アンマウントのいずれでも、必ずここでintervalを解除する
        return () => {
            if (intervalIdRef.current !== null) {
                clearInterval(intervalIdRef.current);
                intervalIdRef.current = null;
            }
        };
    }, [isPaused, resetKey]);

    return (
        <Typography variant="body1" sx={{ fontWeight: 700 }} color={secondsLeft <= 5 ? 'error' : 'text.primary'}>
            ⏱ 残り {secondsLeft}秒
        </Typography>
    );
}
