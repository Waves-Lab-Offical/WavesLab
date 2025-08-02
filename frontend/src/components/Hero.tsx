import Button from "./Button";
import RainbowText from "./RainbowText";
import wavebook from '/images/wavebook.png';

interface HeroProps {
    isDark: boolean;
}

const Hero = ({ isDark }: HeroProps) => {
    return (
        <section
            className={`flex flex-col items-center text-center px-6 py-20 md:py-32 transition-colors duration-500
            ${isDark ? "bg-[#0a0a0a] text-gray-100" : "bg-[#eaeaea] text-gray-900"}`}
        >
            {/* Headline */}
            <h1
                className={`text-4xl md:text-6xl font-semibold mb-2 transition-colors duration-500
                ${isDark ? "text-white" : "text-gray-900"}`}
            >
                WaveBooks
            </h1>

            {/* Subheadline */}
            <p
                className={`text-xl md:text-2xl mb-3 transition-colors duration-500
                ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
                Meet the new WaveBook family.
            </p>

            {/* CTA Buttons */}
            <div className="mb-3 flex gap-4">
                <Button label="Learn More Now" onClick={() => { }} />
                <Button label="Shop WaveBooks" onClick={() => { }} />
            </div>

            {/* Rainbow Tagline */}
            <RainbowText text="Built for Wave Intelligence." />

            {/* Product Image */}
            <div className="mt-12 w-full flex justify-center">
                <img
                    src={wavebook}
                    alt="WaveBook"
                    className="max-w-[700px] w-full h-auto"
                />
            </div>
        </section>
    );
};

export default Hero;