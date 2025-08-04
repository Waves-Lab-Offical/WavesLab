import { motion } from "framer-motion";

const RainbowText = ({ text }: { text: string }) => {
    // Define color cycle
    const colors = [
        "linear-gradient(to right, #ec4899, #f59e0b, #8b5cf6)", // pink → yellow → purple
        "linear-gradient(to right, #f59e0b, #10b981, #3b82f6)", // yellow → green → blue
        "linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899)", // blue → purple → pink
    ];

    return (
        <motion.h1
            className="text-2xl italic font-semibold bg-clip-text text-transparent"
            animate={{ backgroundImage: colors }}
            transition={{
                duration: 2, // seconds per cycle
                repeat: Infinity,
                repeatType: "mirror",
                ease: "linear",
            }}
            style={{
                backgroundImage: colors[0],
            }}
        >
            {text}
        </motion.h1>
    );
};

export default RainbowText;