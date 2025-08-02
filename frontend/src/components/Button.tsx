import { motion } from "framer-motion";

interface ButtonProps {
    label: string;
    onClick?: () => void;
}

const Button = ({ label, onClick }: ButtonProps) => {
    const baseStyle =
        "px-5 py-2 text-sm font-normal rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const style =
        "border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white focus:ring-blue-500";

    return (
        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClick}
            className={`${baseStyle} ${style}`}
        >
            {label}
        </motion.button>
    );
};

export default Button;