import { useNavigate } from "react-router-dom";
import Button from "./Button";

interface OverviewProps {
    isDark: boolean;
}

const Overview = ({ isDark }: OverviewProps) => {
    const navigate = useNavigate();

    // Product card data with custom backgrounds
    const productCards = [
        {
            icon: "/icon.png",
            title: "Wave Studio",
            description: "Unleash your creativity with powerful tools.",
            backgroundImage: "url('/images/wavebook.png')", // Custom background image
            overlayColor: "bg-black/20", // Subtle overlay for text readability
        },
        {
            icon: "/icon.png",
            title: "WavePad",
            description: "The ultimate portable experience.",
            backgroundImage: "url('/images/wavepad.jpg')",
            overlayColor: "bg-black/10",
        },
        {
            icon: "/icon.png",
            title: "WaveBook",
            description: "Designed for productivity and performance.",
            backgroundImage: "url('/images/wavebook.png')",
            overlayColor: "bg-white/10",
        },
        {
            icon: "/icon.png",
            title: "WaveOS",
            description: "Intuitive, secure, and seamlessly integrated.",
            backgroundImage: "url('/images/wavepad.jpg')",
            overlayColor: "bg-black/15",
        },
    ];

    return (
        <div
            className={`min-h-screen transition-colors duration-300 ${
                isDark ? "bg-black" : "bg-white"
            }`}
        >
            {/* Hero Section */}
            <div className="text-center py-16 px-6">
                <h1 className={`text-5xl md:text-6xl font-thin mb-4 ${
                    isDark ? "text-white" : "text-black"
                }`}>
                    Wave
                </h1>
                <p className={`text-xl md:text-2xl font-light ${
                    isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                    Innovation that moves you.
                </p>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {productCards.map((card, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl h-[70vh] cursor-pointer transform transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl"
                            style={{
                                backgroundImage: card.backgroundImage,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat'
                            }}
                            onClick={() => navigate("/store")}
                        >
                            {/* Overlay for better text readability */}
                            <div className={`absolute inset-0 ${card.overlayColor} transition-opacity duration-500 group-hover:opacity-75`} />
                            
                            {/* Content */}
                            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center text-white">
                                {/* Icon */}
                                <div className="mb-6 transform transition-transform duration-500 group-hover:scale-110">
                                    <img 
                                        src={card.icon} 
                                        alt={`${card.title} Logo`} 
                                        className="h-16 w-16 filter drop-shadow-lg" 
                                    />
                                </div>
                                
                                {/* Title */}
                                <h2 className="text-4xl md:text-5xl font-thin mb-4 tracking-tight">
                                    {card.title}
                                </h2>
                                
                                {/* Description */}
                                <p className="text-lg md:text-xl font-light mb-8 max-w-md opacity-90">
                                    {card.description}
                                </p>
                                
                                {/* CTA Button - Apple style */}
                                <Button label="Learn More" onClick={() => navigate('/store')}/>
                            </div>
                            
                            {/* Subtle gradient overlay for depth */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Spacing */}
            <div className="h-20" />
        </div>
    );
};

export default Overview;