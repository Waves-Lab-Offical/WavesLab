import { useState } from "react";
import { Link } from "react-router-dom";

interface SiteMapProps {
    isDark?: boolean;
}

const SiteMap = ({ isDark }: SiteMapProps) => {
    const [searchTerm, setSearchTerm] = useState("");

    const data: any = {
        navItems: [
            {
                label: "Store",
                to: "/store",
                keywords: "WavesLab Store, Buy WaveBooks Online, Purchase WaveOS, Official WavesLab Accessories, Latest Tech Shop",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Shop",
                            keywords: "Shop WaveBooks, Latest WavesLab Products, New Tech Devices, Buy Laptops, Purchase Accessories",
                            items: [
                                { label: "Shop the Latest", to: "/store/latest", keywords: "Latest Wave Products, New Arrivals, Buy New WaveBooks, Shop New Devices" },
                                { label: "WaveBooks", to: "/store/wavebooks", keywords: "WaveBooks Laptops, Buy WaveBooks Online, WavesLab Premium Laptops, Student Laptops" },
                                { label: "WaveOS", to: "/store/waveos", keywords: "WaveOS Devices, Buy WaveOS Systems, Wave Operating System, WavesLab OS Store" },
                                { label: "Accessories", to: "/store/accessories", keywords: "Wave Accessories, Chargers, Keyboards, Official WavesLab Gear, Buy Accessories" }
                            ]
                        },
                        {
                            title: "Quick Links",
                            keywords: "Find Products, Quick Store Links, Search WavesLab, Order Status, Fast Navigation",
                            items: [
                                { label: "Find a Product", to: "/search", keywords: "Search WavesLab Products, Find WaveBooks, Locate Accessories, Product Finder" },
                                { label: "Order Status", to: "/store/order-status", keywords: "Track Order, Order Status WavesLab, Shipment Tracking, Purchase History" }
                            ]
                        },
                        {
                            title: "Shop Special Products",
                            keywords: "Special Editions, Beta Products, Education Deals, Work Devices, Monteverde Edition",
                            items: [
                                { label: "WaveBooks Beta", to: "/store/beta-wavebooks", keywords: "WaveBooks Beta Program, Pre-Release Devices, Developer Testing Hardware" },
                                { label: "WaveBooks Edu", to: "/store/education", keywords: "WaveBooks for Education, Student Discount Laptops, School Devices" },
                                { label: "WaveBooks Work", to: "/store/work", keywords: "WaveBooks for Work, Business Laptops, Productivity Devices, Office Hardware" },
                                { label: "WaveOS Monteverde", to: "/store/monteverde", keywords: "WaveOS Monteverde Edition, Premium OS Release, Limited Edition Systems" }
                            ]
                        }
                    ]
                }
            },
            {
                label: "WaveBooks",
                to: "/books",
                keywords: "WaveBooks Series, WavesLab Laptops, Explore WaveBook Models, Buy WaveBook Online",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore All Books",
                            keywords: "All WaveBooks Models, Compare WaveBook Devices, Light Pro Studio Series",
                            items: [
                                { label: "WaveBook Light", to: "/wave/wavebook-light", keywords: "WaveBook Light, Lightweight Laptop, Affordable WaveBook, Portable Device" },
                                { label: "WaveBook Pro", to: "/wave/wavebook-pro", keywords: "WaveBook Pro, Professional Laptop, High-Performance WaveBook, Workstation" },
                                { label: "WavesLab", to: "/wave/waveslab", keywords: "WavesLab Laptop, Flagship Device, Premium WavesLab Hardware, Creative Laptop" },
                                { label: "WavesLab mini", to: "/wave/waveslab-mini", keywords: "WavesLab Mini, Compact Laptop, Small Form Factor, Budget Device" },
                                { label: "Wave Studio", to: "/wave/wave-studio", keywords: "Wave Studio Laptop, Creative Studio Hardware, Music Production Laptop" },
                                { label: "Wave Pro", to: "/wave/wave-pro", keywords: "Wave Pro Laptop, Performance Device, Gaming WaveBook, High-Speed Laptop" }
                            ]
                        },
                        {
                            title: "Shop WavesLab",
                            keywords: "Shop WavesLab Devices, Buy WavesLab Laptops, Official WavesLab Store",
                            items: [
                                { label: "Shop WavesLab", to: "/waveslab/buy", keywords: "Buy WavesLab, Shop Premium Laptop, Order WavesLab Online, Purchase Flagship" },
                                { label: "Wave Accessories", to: "/wave/accessories", keywords: "Wave Accessories, Compatible Gear, Official Chargers and Keyboards" }
                            ]
                        },
                        {
                            title: "More from Wave",
                            keywords: "Wave Support, WaveOS Monteverde, Additional Wave Products",
                            items: [
                                { label: "Wave Support", to: "/wave/support", keywords: "Wave Support Center, Customer Help, Technical Assistance, Repair WaveBooks" },
                                { label: "WaveOS Monteverde", to: "/wave/os", keywords: "WaveOS Monteverde, Operating System Features, System Upgrades" }
                            ]
                        }
                    ]
                }
            },
            {
                label: "WavePad",
                to: "/wavepad",
                keywords: "WavePad Tablets, Explore WavePad Devices, Buy WavePad Online, WavesLab Tablets",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore All WavePad",
                            keywords: "All WavePad Models, Compare WavePads, Light Pro Mini Series",
                            items: [
                                { label: "Wave Pro", to: "/wave/wave-pro", keywords: "WavePad Pro, Professional Tablet, High-Performance WavePad" },
                                { label: "Wave Light", to: "/wave/wave-light", keywords: "WavePad Light, Affordable Tablet, Lightweight Wave Device" },
                                { label: "Wave", to: "/wave/wave", keywords: "Wave Tablet, Standard Model, Mid-Range WavePad Device" },
                                { label: "Wave mini", to: "/wave/wave-mini", keywords: "WavePad Mini, Compact Tablet, Budget Friendly WavePad" }
                            ]
                        },
                        {
                            title: "Shop WavePad",
                            keywords: "Shop WavePad Devices, Buy Tablets, Purchase WavePad Accessories",
                            items: [
                                { label: "Shop WavePad", to: "/wavepad/shop", keywords: "Buy WavePad, Shop Wave Tablets, Order WavePad Online" },
                                { label: "WavePad Accessories", to: "/wavepad/accessories", keywords: "WavePad Accessories, Official Chargers, Stylus, Cases" }
                            ]
                        },
                        {
                            title: "More from WavePad",
                            keywords: "WavePad Support, WavePad OS, Additional WavePad Services",
                            items: [
                                { label: "WavePad Support", to: "/wavepad/support", keywords: "WavePad Support Center, Technical Help, Repair WavePad Devices" },
                                { label: "WavePad OS", to: "/wavepad/wavepados", keywords: "WavePad Operating System, WavePadOS Features, Software Updates" }
                            ]
                        }
                    ]
                }
            },
            {
                label: "HeadPhones",
                to: "/headphones",
                keywords: "WavesLab HeadPhones, Buy Headphones, Audio Devices, Premium Sound",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore All HeadPhones",
                            keywords: "Explore WavesLab HeadPhones, Audio Devices, HeadPhone Models",
                            items: [
                                { label: "HeadPhones", to: "/headphones", keywords: "Buy HeadPhones, Premium Sound, Over-Ear Headphones, WavesLab Audio" }
                            ]
                        },
                        {
                            title: "Shop HeadPhones",
                            keywords: "Shop WavesLab Headphones, Purchase Audio Gear, Headphone Accessories",
                            items: [
                                { label: "Shop HeadPhones", to: "/headphones/shop", keywords: "Buy HeadPhones Online, Order WavesLab Headphones, Shop Premium Audio" },
                                { label: "HeadPhone Accessories", to: "/headphones/accessories", keywords: "HeadPhone Accessories, Chargers, Replacement Pads, Audio Cables" }
                            ]
                        }
                    ]
                }
            },
            {
                label: "Support",
                to: "/support",
                keywords: "Wave Support, Customer Help, Technical Support, Repair Services",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore Support",
                            keywords: "WaveBooks Support, WavePad Support, HeadPhone Support, WavesLab Assistance",
                            items: [
                                { label: "WaveBooks", to: "/support/wavebooks", keywords: "WaveBooks Support, Laptop Help, Technical Assistance, Repair WaveBooks" },
                                { label: "Wave", to: "/support/wave", keywords: "Wave Tablet Support, Device Help, Fix Wave, Repair Center" },
                                { label: "WavesLab", to: "/support/waveslab", keywords: "WavesLab Support, Flagship Device Help, Repair Service" },
                                { label: "WavePads", to: "/support/wavepads", keywords: "WavePads Support, Tablet Help, Fix WavePads, Service Center" },
                                { label: "HeadPhones", to: "/support/headphone", keywords: "HeadPhones Support, Audio Help, Fix Headphones, Repair Service" }
                            ]
                        },
                        {
                            title: "Get Help",
                            keywords: "Community Support, Repair Options, Contact WavesLab, Customer Service",
                            items: [
                                { label: "Community", to: "/support/community", keywords: "Community Help, User Forums, WavesLab Discussions" },
                                { label: "Repair", to: "/support/repair", keywords: "Repair WavesLab Devices, Fix WaveBooks, Official Service Repair Center" },
                                { label: "Contact Us", to: "/support/contact", keywords: "Contact WavesLab, Customer Support, Ask Questions, Email WavesLab" }
                            ]
                        }
                    ]
                }
            },
            {
                label: 'Careers',
                to: '/careers',
                keywords: "WavesLab Careers, Engineering Jobs, Design Jobs, UI/UX Roles, Work at WavesLab",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: 'Engineering Opportunities',
                            keywords: "Engineering Careers, Software Developer Jobs, Backend Developer Jobs, Kernel Engineering Positions",
                            items: [
                                { label: 'Software Development', to: '/careers?search=software', keywords: "Software Developer Job, Full Stack Developer, WavesLab Engineering Careers" },
                                { label: 'Backend Development', to: '/careers?search=backend', keywords: "Backend Developer Job, API Developer, Node.js Engineer, Database Developer" },
                                { label: 'Kernel Development', to: '/careers?search=kernel', keywords: "Kernel Engineer, OS Development Job, Low-Level Programming Careers" },
                                { label: 'Electrical Engineering', to: '/careers?search=engineer', keywords: "Electrical Engineer Job, Hardware Development Careers, Circuit Design Roles" }
                            ]
                        },
                        {
                            title: 'Design Opportunities',
                            keywords: "Design Careers, UI Design Jobs, UX Design Jobs, Product Design Roles",
                            items: [
                                { label: 'UI/UX Design', to: '/careers?search=ui+ux', keywords: "UI Designer Job, UX Designer Job, Interface Design Careers, WavesLab Design Team" },
                                { label: 'Product Design', to: '/careers?search=product-design', keywords: "Product Designer Job, Creative Design Roles, Hardware Design Careers" }
                            ]
                        },
                        {
                            title: 'UI/UX Opportunities',
                            keywords: "UX Research Jobs, Interface Prototyping Careers, WavesLab UX Roles",
                            items: [
                                { label: 'UX Research', to: '/careers?search=ux', keywords: "UX Research Job, User Research Careers, Customer Experience Analyst" },
                                { label: 'Interface Prototyping', to: '/careers?search=interface+prototyping', keywords: "Interface Prototyping Job, Prototype Designer Careers, UI Testing Roles" }
                            ]
                        }
                    ]
                }
            }
        ]
    };

    // Filter function - searches in both label and keywords
    const filterItems = (items: any[], searchTerm: string) => {
        if (!searchTerm) return items;
        const search = searchTerm.toLowerCase();
        return items.filter(item => 
            item.label.toLowerCase().includes(search) ||
            item.keywords.toLowerCase().includes(search)
        );
    };

    // Filter sections based on search
    const filterSections = (sections: any[], searchTerm: string) => {
        if (!searchTerm) return sections;
        return sections.map(section => ({
            ...section,
            items: filterItems(section.items, searchTerm)
        })).filter(section => section.items.length > 0);
    };

    // Filter nav items based on search
    const filteredNavItems = searchTerm 
        ? data.navItems.map((navItem: any) => ({
            ...navItem,
            submenu: navItem.hasSubmenu ? {
                ...navItem.submenu,
                sections: filterSections(navItem.submenu.sections, searchTerm)
            } : null
        })).filter((navItem: any) => 
            navItem.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
            navItem.keywords.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (navItem.hasSubmenu && navItem.submenu.sections.length > 0)
        )
        : data.navItems;

    return (
        <div className={`min-h-screen bg-white ${isDark && 'invert-100'}`}>
            <div className="max-w-4xl mx-auto px-8 py-32">
                
                {/* Header */}
                <div className="mb-24">
                    <h1 className="text-4xl font-light text-black mb-6">
                        WavesLab Site Map
                    </h1>
                </div>

                {/* Search Bar */}
                <div className="mb-20">
                    <div className="relative max-w-md">
                        <input
                            type="text"
                            placeholder="Search site map"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-3 text-base bg-white border border-gray-200 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        />
                    </div>
                </div>

                {/* Site Map Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-20">
                    {filteredNavItems.map((navItem: any) => (
                        <div key={navItem.label}>
                            {/* Main category */}
                            <div className="mb-8">
                                <Link 
                                    to={navItem.to}
                                    className="text-xl font-medium text-black hover:text-gray-600 transition-colors"
                                >
                                    {navItem.label}
                                </Link>
                            </div>

                            {/* Sections */}
                            {navItem.hasSubmenu && navItem.submenu.sections.map((section: any) => (
                                <div key={section.title} className="mb-12">
                                    <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-4">
                                        {section.title}
                                    </h3>
                                    <div className="space-y-2">
                                        {section.items.map((item: any) => (
                                            <div key={item.label}>
                                                <Link
                                                    to={item.to}
                                                    className="text-base font-light text-black hover:text-gray-600 transition-colors block"
                                                >
                                                    {item.label}
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="mt-32 pt-16 border-t border-gray-100">
                    <p className="text-sm text-gray-500 font-light">
                        Can't find what you're looking for?{" "}
                        <Link 
                            to="/support/contact" 
                            className="text-blue-500 hover:text-blue-600 transition-colors"
                        >
                            Contact our support team
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SiteMap;