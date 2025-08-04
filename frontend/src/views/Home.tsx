import Hero from "../components/Hero";
import Overview from "../components/Overview";
import Carousel from "../components/Carousel";
import { useNavigate } from "react-router-dom";

interface HomeProps {
    isDark: boolean;
}

const Home = ({ isDark }: HomeProps) => {
    const navigate = useNavigate()

    const slides = [
        {
            title: "WaveBook Pro",
            description: "Supercharged by the new Wave M1 chip. A quantum leap for notebooks.",
            image: "/images/wavebook.png",
            buttons: [{
                text: "Learn More", action: () => {
                    navigate('/store')
                }
            }, {
                text: "Buy", action: () => {
                    navigate('/store/wavebook?model=pro?action=checkout')
                }
            }],
        },
        {
            title: "Wave Studio Display",
            description: "A stunning 27-inch 5K Retina display. Designed for creatives.",
            image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/pro-display-og-image?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1573689238241",
            buttons: [{
                text: "Learn More", action: () => {
                    navigate('/store')
                }
            }, {
                text: "Buy Now", action: () => {
                    navigate('/store/accessories/wave-studio-display?model=default?action=checkout')
                }
            }],
        },
        {
            title: "WavePad Max",
            description: "Redesigned with an all-screen display. Power meets versatility.",
            image: "https://www.apple.com/newsroom/images/product/ipad/standard/ipad-pro_next-gen_10302018_big.jpg.large.jpg",
            buttons: [{
                text: "Buy Now", action: () => {
                    navigate('/store/wavepad?model=max?action=checkout')
                }
            }, {
                text: "Learn More", action: () => {
                    navigate('/store')
                }
            }],
        },
    ];

    return (
        <>
            <Hero isDark={isDark} />
            <Overview isDark={isDark} />
            <Carousel slides={slides} isDark={isDark} />
        </>
    );
};

export default Home;
