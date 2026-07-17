import { motion } from "motion/react";

export default function MotionBasic() {
    return (
        <div>
            <motion.img
                src="/src/assets/vite.svg"
                alt="vite.svg"
                initial={{ x: '50vw', y:'50vw' }}
                animate={{ x: '5vw', y:'20vw' }}
                transition={{ 
                    default: {
                        duration: 1,
                        ease: 'easeInOut',
                    },
                    // 横の動きだけをカスタマイズする
                    y: {
                        type: 'spring',
                        damping: 0.5,
                        mass: 1.5,
                        stiffness: 10,
                    }

                }}
            />
        </div>
    );
}

// vw=view wide