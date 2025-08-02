const RainbowText = ({ text }: { text: string }) => {
    return (
        <h1 className="text-2xl italic font-semibold bg-gradient-to-r from-pink-500 via-yellow-500 to-purple-500 bg-clip-text text-transparent">
            {text}
        </h1>
    );
};

export default RainbowText;