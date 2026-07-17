import { motion } from "motion/react";

export default function MotionRepeat() {
    return (
        <motion.img
            src="/vite.svg"
            alt="vite.svg"
            animate={{ rotate: 360 }}
            transition={{
                duration: 1,
                repeat: 5,
                repeatType: 'reverse',
                ease: 'easeInOut'
            }}
        />
    );
}
