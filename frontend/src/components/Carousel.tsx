import { useState, useRef, useEffect } from 'react';

interface CarouselProps {
    slides: {
        title: string;
        description: string;
        image: string;
        buttons: { text: string }[];
    }[];
    isDark: boolean;
}

const Carousel = ({ slides, isDark }: CarouselProps) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (scrollContainerRef.current) {
                const { scrollLeft, clientWidth } = scrollContainerRef.current;
                const newIndex = Math.round(scrollLeft / clientWidth);
                setCurrentSlide(newIndex);
            }
        };

        const container = scrollContainerRef.current;
        container?.addEventListener('scroll', handleScroll);

        return () => {
            container?.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleDotClick = (index: number) => {
        setCurrentSlide(index);
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                left: index * scrollContainerRef.current.clientWidth,
                behavior: 'smooth',
            });
        }
    };

    return (
        <div
            className={`relative w-full h-[120vh] overflow-hidden transition-colors duration-500 ${
                isDark ? "bg-[#0a0a0a]" : "bg-[#f5f5f5]"
            }`}
            data-bg={isDark ? "dark" : "light"}
        >
            {/* Main carousel container */}
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-scroll snap-x snap-mandatory hide-scrollbar"
                style={{ scrollBehavior: 'smooth' }}
            >
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 w-full h-[120vh] flex items-center justify-center p-8 relative snap-center"
                        style={{
                            backgroundImage: `url(${slide.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    >
                        {/* Overlay */}
                        <div
                            className={`absolute inset-0 transition-opacity ${
                                isDark ? "bg-black opacity-40" : "bg-black opacity-20"
                            }`}
                        ></div>

                        {/* Slide Content */}
                        <div className="relative z-10 text-center max-w-2xl">
                            <h1
                                className={`text-4xl md:text-6xl font-bold mb-4 transition-colors ${
                                    isDark ? "text-white" : "text-gray-100"
                                }`}
                            >
                                {slide.title}
                            </h1>
                            <p
                                className={`text-lg md:text-2xl mb-6 transition-colors ${
                                    isDark ? "text-gray-300" : "text-gray-100"
                                }`}
                            >
                                {slide.description}
                            </p>
                            <div>
                                {slide.buttons.map((button, btnIndex) => (
                                    <button
                                        key={btnIndex}
                                        className={`mx-2 px-6 py-3 rounded-full font-semibold transition-colors duration-300 ${
                                            isDark
                                                ? "bg-gray-800 hover:bg-gray-700 text-white"
                                                : "bg-blue-500 hover:bg-blue-600 text-white"
                                        }`}
                                    >
                                        {button.text}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation dots */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                            currentSlide === index
                                ? isDark
                                    ? "bg-white"
                                    : "bg-gray-900"
                                : "bg-gray-500"
                        }`}
                    ></button>
                ))}
            </div>

            {/* Hide scrollbar CSS */}
            <style>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default Carousel;