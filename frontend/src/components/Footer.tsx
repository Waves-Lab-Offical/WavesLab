import { useEffect, useState } from "react";

interface FooterProps {
    isdark: boolean;
    setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
}

const Footer = ({ isdark, setIsDark }: FooterProps) => {
    const [checkbox, setCheckbox] = useState<boolean>(isdark);

    // Update global dark mode when checkbox changes
    useEffect(() => {
        setIsDark(checkbox);
    }, [checkbox, setIsDark]);

    // Sync checkbox state when parent `isdark` changes
    useEffect(() => {
        setCheckbox(isdark);
    }, [isdark]);

    const footerLinks: Record<string, string[]> = {
        "Shop and Learn": ["Store", "WaveOS", "WaveBooks"],
        "Account": ["Manage Your WavesLab ID", "WavesLab Account"],
        "WavesLab Store": ["Find a Product", "Today at WavesLab", "Order Status", "Shopping Help"],
        "For Education": ["WavesLab and Education", "WaveBook Education", "WaveOS Students"],
        "About WavesLab": ["WavesLab", "Career Opportunities", "WavesLab Support"]
    };

    return (
        <footer
            className={`${isdark ? "invert" : ""} bg-gray-50 text-gray-600 text-xs border-t border-[#00000017] border-solid`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <main className="pt-3 pb-8 border-b border-[#00000017] border-solid">
                    WavesLab is built on a simple belief — technology should inspire, not intimidate. From the very beginning, our mission has been to design products that blend premium craftsmanship, powerful performance, and meaningful innovation, without the heavy price tag that locks people out. We don’t believe creativity should be a luxury. That’s why every WaveBook, every line of WaveOS, and every accessory we build is designed to empower — whether you’re studying, creating, or simply exploring what’s possible.

                    Our approach to technology is human‑first: minimalistic design, intuitive software, and uncompromising quality that puts users in control. With WavesLab, you don’t just buy a device; you join a movement dedicated to making premium accessible. We’re committed to sustainable practices, ethical sourcing, and long‑lasting designs that reduce waste and maximize value for our users.

                    Equally important to us is your trust. We are transparent about how we handle your data, respectful of your privacy, and committed to delivering fair terms and dependable support. Our policies — from Privacy and Terms of Service to Warranty and Accessibility — are built to be clear, concise, and user‑friendly, ensuring that your experience with WavesLab is as seamless as the products themselves.

                    We believe responsible innovation is more than just building great technology — it’s about building it for everyone, everywhere. And as we continue to grow, we promise to stay true to this vision: making waves in tech, without drowning you in cost.
                </main>

                <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-semibold text-gray-900 mb-3 text-xs">{category}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href={`/${link.trim().toLowerCase().replace(/\s+/g, "-")}`}
                                            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors duration-200 text-xs leading-5"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-300 mb-6"></div>

                <div className="text-xs text-gray-600 space-y-4 mb-6">
                    <p>
                        More ways to shop:{" "}
                        <a href="/store" className="text-blue-600 hover:underline">
                            Find a WavesLab product
                        </a>
                        . Or email{" "}
                        <a className="text-blue-600 hover:underline" href="mailto:support@waves-labs.com">
                            support@waves-labs.com
                        </a>
                    </p>
                </div>

                <div className="border-t border-gray-300 mb-6"></div>

                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center space-y-4 lg:space-y-0">
                    <div className="text-xs text-gray-600">
                        Copyright © 2025 WavesLab Inc. All rights reserved.
                    </div>

                    <div className="flex flex-wrap gap-4 lg:gap-6 text-xs">
                        <a href="/privacy" className="text-gray-600 hover:text-gray-900 hover:underline border-r border-gray-300 pr-4 lg:pr-6">
                            Privacy Policy
                        </a>
                        <a href="/terms" className="text-gray-600 hover:text-gray-900 hover:underline border-r border-gray-300 pr-4 lg:pr-6">
                            Terms of Use
                        </a>
                        <a href="/sales" className="text-gray-600 hover:text-gray-900 hover:underline border-r border-gray-300 pr-4 lg:pr-6">
                            Sales and Refunds
                        </a>
                        <a href="/legal" className="text-gray-600 hover:text-gray-900 hover:underline border-r border-gray-300 pr-4 lg:pr-6">
                            Legal
                        </a>
                        <a href="/site-map" className="text-gray-600 hover:text-gray-900 hover:underline border-r border-gray-300 pr-4 lg:pr-6">
                            Site map
                        </a>
                    </div>

                    <div className="items-center space-x-2 text-xs text-gray-600">
                        <span>{isdark ? "Dark" : "Light"}</span>
                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={checkbox}
                                onChange={(e) => setCheckbox(e.target.checked)}
                            />
                            <span className="slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;