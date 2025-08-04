import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useLocation } from "react-router-dom";

interface FooterProps {
    isdark: boolean;
    setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
}

const Footer = ({ isdark, setIsDark }: FooterProps) => {
    const [BreadCrumb, setBreadCrumb] = useState<any>([])
    const location = useLocation()

    useEffect(() => {
        const array = location.pathname
            .split("/")
            .filter((seg) => seg !== "");

        setBreadCrumb(array);
    }, [location]);


    const footerLinks: Record<string, string[]> = {
        "Shop and Learn": ["Store", "WaveOS", "WaveBooks"],
        "Account": ["Manage Your WavesLab ID", "WavesLab Account"],
        "WavesLab Store": ["Find a Product", "Today at WavesLab", "Order Status", "Shopping Help"],
        "For Education": ["WavesLab and Education", "WaveBook Education", "WaveOS Students"],
        "About WavesLab": ["WavesLab", "Career Opportunities", "WavesLab Support"],
    };

    // Optional: Sync with localStorage to persist theme
    useEffect(() => {
        localStorage.setItem("theme", isdark ? "dark" : "light");
    }, [isdark]);

    // Dynamic styles for the toggle switch
    const switchStyles = {
        switch: {
            position: 'relative' as const,
            display: 'inline-block',
            width: '32px',
            height: '18px',
        },
        input: {
            opacity: 0,
            width: 0,
            height: 0,
        },
        slider: {
            position: 'absolute' as const,
            cursor: 'pointer',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: isdark ? '#1d1d1f' : '#e5e5e7',
            border: `1px solid ${isdark ? '#424245' : '#d2d2d7'}`,
            transition: 'all 0.2s ease',
            borderRadius: '34px',
        },
        sliderBefore: {
            position: 'absolute' as const,
            content: '""',
            height: '14px',
            width: '14px',
            left: '1px',
            bottom: '1px',
            backgroundColor: isdark ? '#f5f5f7' : '#ffffff',
            transition: 'all 0.2s ease',
            borderRadius: '50%',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
            transform: isdark ? 'translateX(14px)' : 'translateX(0)',
        },
        sliderChecked: {
            backgroundColor: '#0071e3',
            borderColor: '#0071e3',
        }
    };

    return (

        <footer
            className={`border-t border-solid ${isdark
                ? "bg-[#1d1d1f] text-[#a1a1a6] border-[#ffffff23]"
                : "bg-[#f5f5f7] text-[#1d1d1f] border-[#00000023]"
                } transition-colors duration-300 ease-in-out`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className={`flex gap-4 items-center pb-6 mb-6 border-b ${isdark ? "border-[#424245]" : "border-[#d2d2d7]"
                    } leading-relaxed`}>
                    <img src="/icon.png" alt="Icon" className={`h-8 ${isdark && 'invert-100'}`} />
                    {BreadCrumb.length > 0 ? (
                        BreadCrumb.map((crumb: string, index: number) => (
                            <div key={index} className="flex items-center gap-2">

                                <ChevronRight
                                    size={16}
                                    className={isdark ? "text-[#a1a1a6]" : "text-[#6e6e73]"}
                                />

                                {/* Convert slug to Capitalized text */}
                                <span className={isdark ? "text-[#ddddddea]" : "text-[#1d1d1f]"}>
                                    {crumb
                                        .split("-")
                                        .map(
                                            (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                                        )
                                        .join(" ")}
                                </span>
                            </div>
                        ))
                    ) : (
                        <>
                            <ChevronRight
                                size={16}
                                className={isdark ? "text-[#a1a1a6]" : "text-[#6e6e73]"}
                            />
                            <span className={isdark ? "text-[#ddddddea]" : "text-[#1d1d1f]"}>Home</span>
                        </>
                    )}
                </div>
                {/* Mission Statement */}
                <main className={`pb-12 mb-12 border-b ${isdark ? "border-[#424245]" : "border-[#d2d2d7]"
                    } leading-relaxed`}>
                    <p className="text-xs leading-7 mb-6">
                        WavesLab is built on a simple belief — technology should inspire, not intimidate. From the very beginning,
                        our mission has been to design products that blend premium craftsmanship, powerful performance, and meaningful
                        innovation, without the heavy price tag that locks people out. We don't believe creativity should be a luxury.
                        That's why every WaveBook, every line of WaveOS, and every accessory we build is designed to empower — whether
                        you're studying, creating, or simply exploring what's possible.
                    </p>

                    <p className="text-xs leading-7 mb-6">
                        Our approach to technology is human‑first: minimalistic design, intuitive software, and uncompromising quality
                        that puts users in control. With WavesLab, you don't just buy a device; you join a movement dedicated to making
                        premium accessible. We're committed to sustainable practices, ethical sourcing, and long‑lasting designs that
                        reduce waste and maximize value for our users.
                    </p>

                    <p className="text-xs leading-7 mb-6">
                        Equally important to us is your trust. We are transparent about how we handle your data, respectful of your
                        privacy, and committed to delivering fair terms and dependable support. Our policies — from Privacy and Terms
                        of Service to Warranty and Accessibility — are built to be clear, concise, and user‑friendly, ensuring that
                        your experience with WavesLab is as seamless as the products themselves.
                    </p>

                    <p className="text-xs leading-7">
                        We believe responsible innovation is more than just building great technology — it's about building it for
                        everyone, everywhere. And as we continue to grow, we promise to stay true to this vision: making waves in
                        tech, without drowning you in cost.
                    </p>
                </main>

                {/* Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className={`font-semibold text-xs mb-4 ${isdark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"
                                }`}>
                                {category}
                            </h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href={`/${link.trim().toLowerCase().replace(/\s+/g, "-")}`}
                                            className={`text-xs leading-5 transition-colors duration-200 ${isdark
                                                ? "text-[#a1a1a6] hover:text-[#f5f5f7]"
                                                : "text-[#6e6e73] hover:text-[#1d1d1f]"
                                                } hover:underline`}
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className={`border-t ${isdark ? "border-[#424245]" : "border-[#d2d2d7]"
                    } pt-6 mb-6`}></div>

                <div className="text-xs mb-6">
                    <p className={isdark ? "text-[#a1a1a6]" : "text-[#6e6e73]"}>
                        More ways to shop:{" "}
                        <a
                            href="/store"
                            className="text-[#0071e3] hover:underline transition-colors duration-200"
                        >
                            Find a WavesLab product
                        </a>
                        . Or email{" "}
                        <a
                            className="text-[#0071e3] hover:underline transition-colors duration-200"
                            href="mailto:support@waves-labs.com"
                        >
                            support@waves-labs.com
                        </a>
                    </p>
                </div>

                <div className={`border-t ${isdark ? "border-[#424245]" : "border-[#d2d2d7]"
                    } pt-6`}></div>

                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center space-y-6 lg:space-y-0">
                    <div className={`text-xs ${isdark ? "text-[#a1a1a6]" : "text-[#6e6e73]"
                        }`}>
                        Copyright © 2025 WavesLab Inc. All rights reserved.
                    </div>

                    <div className="flex flex-wrap gap-6 text-xs">
                        {["Privacy Policy", "Terms of Use", "Sales and Refunds", "Legal", "Site map"].map((item, index, array) => (
                            <a
                                key={item}
                                href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                                className={`transition-colors duration-200 ${isdark
                                    ? "text-[#a1a1a6] hover:text-[#f5f5f7]"
                                    : "text-[#6e6e73] hover:text-[#1d1d1f]"
                                    } hover:underline ${index < array.length - 1 ? `border-r pr-6 ${isdark ? "border-[#424245]" : "border-[#d2d2d7]"
                                        }` : ""
                                    }`}
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center space-x-3 text-xs">
                        <span className={isdark ? "text-[#a1a1a6]" : "text-[#6e6e73]"}>
                            {isdark ? "Dark" : "Light"}
                        </span>
                        <label style={switchStyles.switch}>
                            <input
                                type="checkbox"
                                checked={isdark}
                                onChange={(e) => setIsDark(e.target.checked)}
                                style={switchStyles.input}
                            />
                            <span
                                style={{
                                    ...switchStyles.slider,
                                    ...(isdark ? switchStyles.sliderChecked : {}),
                                }}
                            >
                                <span
                                    style={switchStyles.sliderBefore}
                                />
                            </span>
                        </label>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;