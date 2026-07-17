import { motion } from "motion/react";

export default function MotionFrame() {
    return (
        <motion.img
            src="/src/assets/vite.svg"
            alt="vite.svg"
            animate={{
                rotate: [0, 90, -90, 45, 360],
                scale: [1, 0.8, 1.1, 1.5, 1],
            }}
            transition={{
                duration: 10,
                // 書く時間の動きを表している
                times: [0, 0.2, 0.6, 0.7, 1]
                //各コマでの動きを設定してる
                //それぞれの秒数にanimateを設定している
                //間の時間はdefaultで動きを入れてくれているみたいな感じらしい

            }}
        />
    );
}