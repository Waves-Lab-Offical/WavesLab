import { useState, useRef, useEffect } from 'react';

interface CarouselProps {
    slides: {
        title: string;
        description: string;
        image: string;
        buttons: { text: string; action?: () => void }[];
        category?: string;
    }[];
    isDark: boolean;
}

const Carousel = ({ slides, isDark }: CarouselProps) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [transformState, setTransformState] = useState(0);
    const [direction, setDirection] = useState<number>(1);
    const intervalRef = useRef<any>(null);

    // Auto-play functionality
    useEffect(() => {
        if (isPlaying && !isHovered) {
            intervalRef.current = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }, 5000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPlaying, isHovered, slides.length]);

    // Auto-transform animation cycle
    useEffect(() => {
        const transformCycle = setInterval(() => {
            setTransformState(prev => {
                if (prev === 0) return 1; // static to transforming
                if (prev === 1) return 2; // transforming to card
                return 0; // card back to static
            });
        }, 4000);

        return () => clearInterval(transformCycle);
    }, []);

    const nextSlide = () => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index: number) => {
        setDirection(index > currentSlide ? 1 : -1);
        setCurrentSlide(index);
    };

    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    // Dynamic styles based on transform state
    const getContainerStyles = () => {
        const baseStyles = `relative w-full overflow-hidden transition-all duration-1000 ease-out ${isDark
                ? "bg-gradient-to-br from-gray-900 via-black to-gray-800"
                : "bg-gradient-to-br from-gray-50 via-white to-gray-100"
            }`;

        switch (transformState) {
            case 0: // Static - full screen
                return `${baseStyles} h-screen`;
            case 1: // Transforming - intermediate state
                return `${baseStyles} h-[85vh] rounded-t-3xl shadow-2xl`;
            case 2: // Card - compact card format
                return `${baseStyles} h-[70vh] rounded-3xl shadow-2xl mx-8 my-16`;
            default:
                return `${baseStyles} h-screen`;
        }
    };

    const getMainCardStyles = () => {
        const baseStyles = `relative overflow-hidden backdrop-blur-xl transition-all duration-1000 shadow-2xl ${isDark
                ? "bg-gray-800/40 border border-gray-700/30"
                : "bg-white/40 border border-gray-200/30"
            }`;

        switch (transformState) {
            case 0: // Static
                return `${baseStyles} h-full w-full rounded-xl`;
            case 1: // Transforming
                return `${baseStyles} h-full w-full rounded-2xl transform scale-95`;
            case 2: // Card
                return `${baseStyles} h-full w-full rounded-3xl transform scale-90`;
            default:
                return `${baseStyles} h-full w-full rounded-none`;
        }
    };

    const getContentScale = () => {
        switch (transformState) {
            case 0: return 'scale-100';
            case 1: return 'scale-95';
            case 2: return 'scale-90';
            default: return 'scale-100';
        }
    };

    return (
        <div className={`flex items-center justify-center min-h-screen ${!isDark ? 'bg-gray-100' : 'bg-black'}`}>
            <div
                className={getContainerStyles()}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    transform: transformState === 2 ? 'perspective(1000px) rotateX(5deg)' : 'none',
                }}
            >
                {/* Background Pattern */}
                <div className={`absolute inset-0 opacity-5 transition-opacity duration-1000 ${transformState === 2 ? 'opacity-10' : 'opacity-5'
                    } ${isDark ? "bg-[url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"0 0 60 60\"><rect width=\"60\" height=\"60\" fill=\"%23ffffff\"/><circle cx=\"30\" cy=\"30\" r=\"1\" fill=\"%23000000\"/></svg>')] " : "bg-[url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"0 0 60 60\"><rect width=\"60\" height=\"60\" fill=\"%23000000\"/><circle cx=\"30\" cy=\"30\" r=\"1\" fill=\"%23ffffff\"/></svg>')]"
                    }`} />

                {/* Main Card Container */}
                <div className="flex items-center justify-center h-full px-8">
                    <div className="relative w-full max-w-6xl">
                        <div
                            key={currentSlide}
                            className="relative"
                            style={{
                                transform: `translateX(${direction > 0 ? 0 : 0}px)`,
                                transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                            }}
                        >
                            {/* Enterprise Card */}
                            <div
                                className={getMainCardStyles()}
                                style={{
                                    backgroundImage: `linear-gradient(135deg, ${isDark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.1)'
                                        }, transparent), url(${slides[currentSlide].image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                {/* Gradient Overlay */}
                                <div className={`absolute inset-0 transition-all duration-1000 ${isDark
                                        ? "bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                                        : "bg-gradient-to-t from-black/50 via-black/10 to-transparent"
                                    }`} />

                                {/* Content */}
                                <div className={`relative z-10 h-full flex flex-col justify-center items-center text-center p-12 transition-transform duration-1000 ${getContentScale()}`}>
                                    {/* Category Badge */}
                                    {slides[currentSlide].category && (
                                        <div
                                            className={`mb-6 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm transition-all duration-1000 ${isDark
                                                    ? "bg-white/10 text-gray-200 border border-white/20"
                                                    : "bg-black/10 text-gray-800 border border-black/20"
                                                } ${transformState === 2 ? 'transform -translate-y-2' : ''}`}
                                        >
                                            {slides[currentSlide].category}
                                        </div>
                                    )}

                                    {/* Title */}
                                    <h1
                                        className={`font-thin mb-6 text-white tracking-tight leading-tight transition-all duration-1000 ${transformState === 0 ? 'text-5xl md:text-7xl' :
                                                transformState === 1 ? 'text-4xl md:text-6xl' :
                                                    'text-3xl md:text-5xl'
                                            } ${transformState === 2 ? 'transform -translate-y-4' : ''}`}
                                    >
                                        {slides[currentSlide].title}
                                    </h1>

                                    {/* Description */}
                                    <p
                                        className={`font-light mb-10 text-gray-200 max-w-3xl leading-relaxed transition-all duration-1000 ${transformState === 0 ? 'text-xl md:text-2xl' :
                                                transformState === 1 ? 'text-lg md:text-xl' :
                                                    'text-base md:text-lg'
                                            } ${transformState === 2 ? 'transform -translate-y-2' : ''}`}
                                    >
                                        {slides[currentSlide].description}
                                    </p>

                                    {/* Buttons */}
                                    <div className={`flex flex-wrap justify-center gap-4 transition-all duration-1000 ${transformState === 2 ? 'transform translate-y-2 scale-95' : ''
                                        }`}>
                                        {slides[currentSlide].buttons.map((button, btnIndex) => (
                                            <button
                                                key={btnIndex}
                                                onClick={button.action}
                                                className={`px-8 py-4 rounded-full font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95 ${transformState === 2 ? 'text-base px-6 py-3' : 'text-lg px-8 py-4'
                                                    } ${btnIndex === 0
                                                        ? "bg-white text-black hover:bg-gray-100 shadow-lg"
                                                        : "bg-white/20 text-white border border-white/30 hover:bg-white/30"
                                                    }`}
                                            >
                                                {button.text}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Subtle Card Glow */}
                                <div className={`absolute inset-0 rounded-3xl transition-all duration-1000 ${transformState === 2 ?
                                        (isDark ? "shadow-2xl shadow-blue-500/20" : "shadow-2xl shadow-gray-900/20") :
                                        (isDark ? "shadow-2xl shadow-blue-500/10" : "shadow-2xl shadow-gray-900/10")
                                    }`} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows - fade out in card mode */}
                <button
                    onClick={prevSlide}
                    className={`absolute left-8 top-1/2 -translate-y-1/2 p-4 rounded-full backdrop-blur-md transition-all duration-1000 hover:scale-110 active:scale-90 ${transformState === 2 ? 'opacity-30 scale-75' : 'opacity-100 scale-100'
                        } ${isDark
                            ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                            : "bg-black/10 hover:bg-black/20 text-black border border-black/20"
                        }`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <button
                    onClick={nextSlide}
                    className={`absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-full backdrop-blur-md transition-all duration-1000 hover:scale-110 active:scale-90 ${transformState === 2 ? 'opacity-30 scale-75' : 'opacity-100 scale-100'
                        } ${isDark
                            ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                            : "bg-black/10 hover:bg-black/20 text-black border border-black/20"
                        }`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Bottom Navigation */}
                <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-4 transition-all duration-1000 ${transformState === 2 ? 'transform translate-y-2 scale-90' : ''
                    }`}>
                    {/* Progress Dots */}
                    <div className="flex space-x-3">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`relative overflow-hidden rounded-full transition-all duration-300 hover:scale-120 active:scale-80 ${currentSlide === index ? "w-8 h-3" : "w-3 h-3"
                                    }`}
                            >
                                <div className={`absolute inset-0 rounded-full transition-colors duration-300 ${currentSlide === index
                                        ? isDark ? "bg-white" : "bg-gray-900"
                                        : "bg-gray-500"
                                    }`} />
                                {currentSlide === index && (
                                    <div
                                        className={`absolute inset-0 rounded-full transition-colors duration-500 ${isDark ? "bg-blue-400" : "bg-blue-600"
                                            }`}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Play/Pause Button - Bottom Right */}
                <button
                    onClick={togglePlayPause}
                    className={`absolute bottom-8 right-8 p-4 rounded-full backdrop-blur-md transition-all duration-1000 hover:scale-110 active:scale-90 ${transformState === 2 ? 'transform translate-y-2 scale-75' : ''
                        } ${isDark
                            ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                            : "bg-black/10 hover:bg-black/20 text-black border border-black/20"
                        }`}
                >
                    {isPlaying ? (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    )}
                </button>

                {/* Slide Counter */}
                <div
                    className={`absolute top-8 right-8 px-4 py-2 rounded-full backdrop-blur-md text-sm font-medium transition-all duration-1000 ${transformState === 2 ? 'transform -translate-y-2 scale-90' : ''
                        } ${isDark
                            ? "bg-white/10 text-white border border-white/20"
                            : "bg-black/10 text-black border border-black/20"
                        }`}
                >
                    {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </div>

                {/* Transform State Indicator */}
                <div className={`absolute top-8 left-8 px-4 py-2 rounded-full backdrop-blur-md text-sm font-medium transition-all duration-1000 ${isDark
                        ? "bg-white/10 text-white border border-white/20"
                        : "bg-black/10 text-black border border-black/20"
                    }`}>
                    Welcome
                </div>
            </div>
        </div>
    );
};

export default Carousel