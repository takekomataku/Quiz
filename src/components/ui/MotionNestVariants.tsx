import { motion } from "motion/react";
import { books } from "../../datas/books";

export default function MotionNestVariants() {
    const list = {
        initial: { backgroundColor: '#fff' },
        animate: { backgroundColor: '#90ee90', transition: { duration: 5 } },
    };
    const item = {
        initial: { x: '100vw', opacity: 0 },
        animate: { x: 0, opacity: 1, transition: { duration: 2 } },
    };

    return (        
        //このulはlistというアニメーションを使います、ということ。
        <motion.ul variants={list}
        //motionはinitialとanimateのどちらを使えばいいかわからないのでここで設定してる
            initial="initial" animate="animate"

            style={{ border: '1px solid #000', width: '80vw' }}>

                {books.map(b => (
                    <motion.li key={b.isbn} variants={item}
                        style={{ padding: '5px' }}>
                            {b.title} ({b.price}円)
                        </motion.li>
                ))}

            </motion.ul>
    );
}

//親要素と子要素にVariantsを設定して、
// 親のアニメーション開始と同時に子要素にも同じ名前のアニメーションを実行するサンプル