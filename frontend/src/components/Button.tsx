import { motion } from "framer-motion";

interface ButtonProps {
    label: string;
    onClick?: () => void;
}

const Button = ({ label, onClick }: ButtonProps) => {
    return (
        <motion.button
            onClick={onClick}
            whileHover={{ scale: 1.1, rotate: 1, boxShadow: "0px 8px 20px rgba(59,130,246,0.4)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="px-6 py-2 text-sm font-medium text-blue-500 border border-blue-500 rounded-full hover:bg-blue-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
            {label}
        </motion.button>
    );
};

export default Button;