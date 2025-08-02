import { useNavigate } from "react-router-dom";
import Button from "./Button";

interface OverviewProps {
    isDark: boolean;
}

const Overview = ({ isDark }: OverviewProps) => {
    const navigate = useNavigate();

    // Product card data
    const productCards = [
        {
            icon: "/icon.png",
            title: "Wave Studio",
            description: "Unleash your creativity with powerful tools.",
            imageClass: "bg-gradient-to-br from-[#80008038] to-[#0000ff3b]",
        },
        {
            icon: "/icon.png",
            title: "WavePad",
            description: "The ultimate portable experience.",
            imageClass: "bg-gradient-to-br from-[#00800038] to-[#0080802f]",
        },
        {
            icon: "/icon.png",
            title: "WaveBook",
            description: "Designed for productivity and performance.",
            imageClass: "bg-gradient-to-br from-[#ff000031] to-[#ffa60038]",
        },
        {
            icon: "/icon.png",
            title: "WaveOS",
            description: "Intuitive, secure, and seamlessly integrated.",
            imageClass: "bg-gradient-to-br from-[#ffff001c] to-[#80008027]",
        },
    ];

    return (
        <div
            className={`grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-3 p-3 min-h-screen transition-colors duration-500 ${isDark ? "bg-[#0a0a0a]" : "bg-[#f5f5f5]"
                }`}
        >
            {productCards.map((card, index) => (
                <div
                    key={index}
                    className={`
                        ${card.imageClass}
                        h-[80vh]
                        flex flex-col items-center justify-center
                        p-6 text-center
                        hover:opacity-75
                        transition-all duration-700
                        ${isDark ? "text-white" : "text-[#111111]"}
                    `}
                >
                    <div className="text-6xl mb-4">
                        <img src={card.icon} alt={`${card.title} Logo`} className="h-18" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2">{card.title}</h2>
                    <p
                        className={`text-lg mb-4 ${isDark ? "text-gray-300" : "text-gray-700"
                            }`}
                    >
                        {card.description}
                    </p>
                    <Button label="Learn More" onClick={() => navigate("/store")} />
                </div>
            ))}
        </div>
    );
};

export default Overview;