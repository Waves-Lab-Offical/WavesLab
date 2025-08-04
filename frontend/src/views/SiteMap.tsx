import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Variants } from 'framer-motion'

interface SiteMapProps {
    isDark: boolean;
}

const SiteMap = ({ isDark }: SiteMapProps) => {
    const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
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

    // Theme styles
    const themeStyles = {
        background: isDark ? "bg-[#000000]" : "bg-[#f5f5f7]",
        cardBackground: isDark ? "bg-[#1d1d1f]/80 backdrop-blur-xl" : "bg-white/80 backdrop-blur-xl",
        sectionBackground: isDark ? "bg-[#2d2d2d]/50" : "bg-gray-50/80",
        text: {
            primary: isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]",
            secondary: isDark ? "text-[#86868b]" : "text-[#6e6e73]",
            muted: isDark ? "text-[#6e6e73]" : "text-[#86868b]"
        },
        border: isDark ? "border-[#2d2d2d]" : "border-[#d2d2d7]",
        glass: isDark 
            ? "bg-[#1d1d1f]/30 backdrop-blur-2xl border border-[#2d2d2d]/20"
            : "bg-white/30 backdrop-blur-2xl border border-[#d2d2d7]/20"
    };

    // Animation variants
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { 
            opacity: 0, 
            y: 30,
            filter: "blur(4px)"
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const sectionVariants: Variants = {
        hidden: { 
            opacity: 0,
            height: 0,
            y: -20
        },
        visible: {
            opacity: 1,
            height: "auto",
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
                staggerChildren: 0.05
            }
        }
    };

    const linkVariants: Variants = {
        rest: { 
            scale: 1, 
            x: 0,
            opacity: 0.8 
        },
        hover: { 
            scale: 1.02, 
            x: 8,
            opacity: 1,
            transition: {
                duration: 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    // Filter function
    const filterItems = (items: any[], searchTerm: string) => {
        if (!searchTerm) return items;
        return items.filter(item => 
            item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.keywords.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    // Toggle section expansion
    const toggleSection = (sectionId: string) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(sectionId)) {
            newExpanded.delete(sectionId);
        } else {
            newExpanded.add(sectionId);
        }
        setExpandedSections(newExpanded);
    };

    return (
        <motion.div 
            className={`min-h-screen ${themeStyles.background} transition-all duration-500 relative overflow-hidden`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/5 rounded-full"
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-500/5 rounded-full"
                    animate={{
                        x: [0, -100, 0],
                        y: [0, 50, 0],
                        scale: [1.1, 1, 1.1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
                
                {/* Header */}
                <motion.div 
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    <motion.h1 
                        className={`text-5xl lg:text-7xl font-bold ${themeStyles.text.primary} mb-6 text-black`}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Site Map
                    </motion.h1>
                    <motion.p 
                        className={`text-xl ${themeStyles.text.secondary} max-w-2xl mx-auto font-light leading-relaxed`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Explore all WavesLab products, services, and resources in one comprehensive overview.
                    </motion.p>
                </motion.div>

                {/* Search Bar */}
                <motion.div 
                    className="mb-12 max-w-2xl mx-auto"
                    variants={itemVariants}
                >
                    <div className="relative">
                        <motion.input
                            type="text"
                            placeholder="Search site map..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`w-full px-6 py-4 text-lg ${themeStyles.cardBackground} ${themeStyles.border} border rounded-2xl ${themeStyles.text.primary} placeholder-${isDark ? '[#86868b]' : '[#6e6e73]'} focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300`}
                            whileFocus={{ scale: 1.02 }}
                            transition={{ duration: 0.2 }}
                        />
                        <motion.div 
                            className="absolute right-4 top-1/2 transform -translate-y-1/2"
                            whileHover={{ scale: 1.1 }}
                        >
                            <svg className={`w-6 h-6 ${themeStyles.text.muted}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Site Map Grid */}
                <motion.div 
                    className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
                    variants={containerVariants}
                >
                    {data.navItems.map((navItem: any, index: number) => (
                        <motion.div
                            key={navItem.label}
                            className={`${themeStyles.glass} rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 relative overflow-hidden`}
                            variants={itemVariants}
                            whileHover={{ y: -8, scale: 1.02 }}
                            custom={index}
                        >
                            {/* Card glow effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl"
                                animate={{
                                    opacity: [0.3, 0.6, 0.3],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />

                            {/* Main category header */}
                            <motion.div 
                                className="relative z-10 mb-6"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link 
                                    to={navItem.to}
                                    className="group"
                                >
                                    <motion.h2 
                                        className={`text-2xl font-bold ${themeStyles.text.primary} mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300`}
                                        whileHover={{ x: 4 }}
                                    >
                                        {navItem.label}
                                    </motion.h2>
                                </Link>
                                <motion.button
                                    onClick={() => toggleSection(navItem.label)}
                                    className={`text-sm ${themeStyles.text.secondary} hover:${themeStyles.text.primary} transition-colors duration-200 flex items-center space-x-2`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span>
                                        {expandedSections.has(navItem.label) ? 'Show less' : 'Show more'}
                                    </span>
                                    <motion.svg 
                                        className="w-4 h-4"
                                        animate={{ rotate: expandedSections.has(navItem.label) ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </motion.svg>
                                </motion.button>
                            </motion.div>

                            {/* Expandable sections */}
                            <AnimatePresence>
                                {expandedSections.has(navItem.label) && navItem.hasSubmenu && (
                                    <motion.div
                                        variants={sectionVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="hidden"
                                        className="space-y-6 relative z-10"
                                    >
                                        {navItem.submenu.sections.map((section: any, sectionIndex: number) => (
                                            <motion.div 
                                                key={section.title}
                                                className={`p-4 rounded-2xl ${themeStyles.sectionBackground}`}
                                                variants={itemVariants}
                                                custom={sectionIndex}
                                            >
                                                <motion.h3 
                                                    className={`text-lg font-semibold ${themeStyles.text.primary} mb-4 flex items-center`}
                                                    whileHover={{ x: 4 }}
                                                >
                                                    <motion.div
                                                        className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-3"
                                                        animate={{ scale: [1, 1.2, 1] }}
                                                        transition={{ duration: 2, repeat: Infinity }}
                                                    />
                                                    {section.title}
                                                </motion.h3>
                                                <div className="space-y-2">
                                                    {filterItems(section.items, searchTerm).map((item: any, itemIndex: number) => (
                                                        <motion.div
                                                            key={item.label}
                                                            variants={linkVariants}
                                                            initial="rest"
                                                            whileHover="hover"
                                                            custom={itemIndex}
                                                        >
                                                            <Link
                                                                to={item.to}
                                                                className={`block py-2 px-3 rounded-xl text-sm ${themeStyles.text.secondary} hover:${themeStyles.text.primary} hover:bg-opacity-50 transition-all duration-200 font-medium`}
                                                            >
                                                                {item.label}
                                                            </Link>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Preview items when collapsed */}
                            {!expandedSections.has(navItem.label) && navItem.hasSubmenu && (
                                <motion.div 
                                    className="space-y-2 relative z-10"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    {navItem.submenu.sections.slice(0, 1).map((section: any) => 
                                        section.items.slice(0, 3).map((item: any, itemIndex: number) => (
                                            <motion.div
                                                key={item.label}
                                                variants={linkVariants}
                                                initial="rest"
                                                whileHover="hover"
                                                custom={itemIndex}
                                            >
                                                <Link
                                                    to={item.to}
                                                    className={`block py-2 px-3 rounded-xl text-sm ${themeStyles.text.muted} hover:${themeStyles.text.primary} transition-all duration-200 font-light`}
                                                >
                                                    {item.label}
                                                </Link>
                                            </motion.div>
                                        ))
                                    )}
                                    <motion.div 
                                        className={`text-xs ${themeStyles.text.muted} px-3 py-2`}
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        +{navItem.submenu.sections.reduce((acc: number, section: any) => acc + section.items.length, 0) - 3} more items
                                    </motion.div>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Footer info */}
                <motion.div 
                    className="text-center mt-20"
                    variants={itemVariants}
                >
                    <motion.p 
                        className={`${themeStyles.text.muted} text-sm font-light`}
                        whileHover={{ scale: 1.05 }}
                    >
                        Can't find what you're looking for?{" "}
                        <Link 
                            to="/support/contact" 
                            className="text-blue-500 hover:text-blue-400 transition-colors duration-200 font-medium"
                        >
                            Contact our support team
                        </Link>
                    </motion.p>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SiteMap;