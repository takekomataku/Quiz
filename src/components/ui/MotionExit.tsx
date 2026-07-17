import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function MotionExit() {
    // 表示・非表示を制御するためのState
    const [show, setShow] = useState(false);

    return (
        <div>
            {/* ボタンをshowがfalseの時表示、その反対非表示。 */}
            {/* (!show)がfalseの状態、falseは非表示。 */}
            <button onClick={() => setShow(!show)}>
                {show ? '非表示' : '表示'}
            </button>
            {/* showの値に応じて画像を表示・非表示 */}
        
            <AnimatePresence>
                {/*&&は、もしshowがtrueなら右側の要素を画面に表示する、という条件分岐。 */}
                {/* もしtrueなら画像を映し出す */}
                {/* 左側が false だったら、右側はもう見ない（無視する）」というサボり癖のような性質があり */}
                {show && (
                    <motion.img
                        src='/src/assets/vite.svg'
                        alt="vite.svg"
                        // 登場する前, 透明度を0からスタート
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        // 画面から消える時,透明度を0に向かって変化
                        exit={{ opacity: 0 }}
                        // 変化にかける時間
                        transition={{ duration: 1 }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}