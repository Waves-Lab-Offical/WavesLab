import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ShoppingBagIcon, ChevronLeftIcon, User2 } from 'lucide-react'
import logo from '/icon.png'
import useNavContrast from '../hooks/useNavContrast'

// Strictly typed navigation structure
interface SubMenuItem {
    label: string
    to: string
    description?: string
}

interface NavItem {
    label: string
    to: string
    hasSubmenu: boolean
    submenu?: {
        sections: {
            title: string
            items: SubMenuItem[]
        }[]
    }
}

interface NavigationData {
    navItems: NavItem[]
}

const Navbar = (props: any) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [hoveredItem, setHoveredItem] = useState<string | null>(null)
    const [mobileSubmenuStack, setMobileSubmenuStack] = useState<string[]>([])
    const [hoverTimeout, setHoverTimeout] = useState<any>(null)

    // Fixed dark mode state logic
    const navContrastMode = useNavContrast()
    const [isDark, setIsDark] = useState(() => {
        // Initialize with navContrastMode if available, otherwise use props
        return navContrastMode !== undefined ? navContrastMode : (props.isdark || false)
    })

    // Dynamic dark mode updates
    useEffect(() => {
        // Priority order: navContrastMode > props.isdark
        if (navContrastMode !== undefined) {
            setIsDark(navContrastMode)
        } else {
            setIsDark(props.isdark || false)
        }
    }, [navContrastMode, props.isdark])

    // Navigation data structure matching Waves Lab's style
    const navigationData: NavigationData = {
        navItems: [
            {
                label: "Store",
                to: "/store",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Shop",
                            items: [
                                { label: "Shop the Latest", to: "/store/latest" },
                                { label: "WaveBooks", to: "/store/wavebooks" },
                                { label: "WaveOS", to: "/store/waveos" },
                                { label: "Accessories", to: "/store/accessories" }
                            ]
                        },
                        {
                            title: "Quick Links",
                            items: [
                                { label: "Find a Product", to: "/search" },
                                { label: "Order Status", to: "/store/order-status" },
                            ]
                        },
                        {
                            title: "Shop Special Products",
                            items: [
                                { label: "WaveBooks Beta", to: "/store/beta-wavebooks" },
                                { label: "WaveBooks Edu", to: "/store/education" },
                                { label: "WaveBooks Work", to: "/store/work" },
                                { label: "WaveOS Monteverde", to: "/store/monteverde" }
                            ]
                        }
                    ]
                }
            },
            {
                label: "WaveBooks",
                to: "/books",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore All Books",
                            items: [
                                { label: "WaveBook Light", to: "/wave/wavebook-light" },
                                { label: "WaveBook Pro", to: "/wave/wavebook-pro" },
                                { label: "WavesLab", to: "/wave/waveslab" },
                                { label: "WavesLab mini", to: "/wave/waveslab-mini" },
                                { label: "Wave Studio", to: "/wave/wave-studio" },
                                { label: "Wave Pro", to: "/wave/wave-pro" }
                            ]
                        },
                        {
                            title: "Shop WavesLab",
                            items: [
                                { label: "Shop WavesLab", to: "/waveslab/buy" },
                                { label: "Wave Accessories", to: "/wave/accessories" },
                            ]
                        },
                        {
                            title: "More from Wave",
                            items: [
                                { label: "Wave Support", to: "/wave/support" },
                                { label: "WaveOS Monteverde", to: "/wave/os" },
                            ]
                        }
                    ]
                }
            },
            {
                label: "WavePad",
                to: "/wavepad",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore All WavePad",
                            items: [
                                { label: "Wave Pro", to: "/wave/wave-pro" },
                                { label: "Wave Light", to: "/wave/wave-light" },
                                { label: "Wave", to: "/wave/wave" },
                                { label: "Wave mini", to: "/wave/wave-mini" }
                            ]
                        },
                        {
                            title: "Shop WavePad",
                            items: [
                                { label: "Shop WavePad", to: "/wavepad/shop" },
                                { label: "WavePad Accessories", to: "/wavepad/accessories" },
                            ]
                        },
                        {
                            title: "More from WavePad",
                            items: [
                                { label: "WavePad Support", to: "/wavepad/support" },
                                { label: "WavePad OS", to: "/wavepad/wavepados" },
                            ]
                        }
                    ]
                }
            },
            {
                label: "HeadPhones",
                to: "/headphones",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore All HeadPhones",
                            items: [
                                { label: "HeadPhones", to: "/headphones" },
                            ]
                        },
                        {
                            title: "Shop HeadPhones",
                            items: [
                                { label: "Shop HeadPhones", to: "/headphones/shop" },
                                { label: "HeadPhone Accessories", to: "/headphones/accessories" }
                            ]
                        }
                    ]
                }
            },
            {
                label: "Support",
                to: "/support",
                hasSubmenu: true,
                submenu: {
                    sections: [
                        {
                            title: "Explore Support",
                            items: [
                                { label: "WaveBooks", to: "/support/wavebooks" },
                                { label: "Wave", to: "/support/wave" },
                                { label: "WavesLab", to: "/support/waveslab" },
                                { label: "WavePads", to: "/support/wavepads" },
                                { label: "HeadPhones", to: "/support/headphone" },
                            ]
                        },
                        {
                            title: "Get Help",
                            items: [
                                { label: "Community", to: "/support/community" },
                                { label: "Repair", to: "/support/repair" },
                                { label: "Contact Us", to: "/support/contact" }
                            ]
                        }
                    ]
                }
            }
        ]
    }

    // Clear hover timeout on unmount
    useEffect(() => {
        return () => {
            if (hoverTimeout) {
                clearTimeout(hoverTimeout)
            }
        }
    }, [hoverTimeout])

    // Handle mouse enter with delay
    const handleMouseEnter = (itemLabel: string) => {
        if (hoverTimeout) {
            clearTimeout(hoverTimeout)
        }
        setHoveredItem(itemLabel)
    }

    // Handle mouse leave with delay
    const handleMouseLeave = () => {
        const timeout = setTimeout(() => {
            setHoveredItem(null)
        }, 150) // Small delay to prevent flickering
        setHoverTimeout(timeout)
    }

    // Handle mobile submenu navigation
    const handleMobileSubmenu = (itemLabel: string) => {
        setMobileSubmenuStack([...mobileSubmenuStack, itemLabel])
    }

    const handleMobileBack = () => {
        const newStack = [...mobileSubmenuStack]
        newStack.pop()
        setMobileSubmenuStack(newStack)
    }

    // Animation variants
    const containerVariants: Variants = {
        hidden: {
            opacity: 0,
            y: -10
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.28, 0, 0.63, 1],
                staggerChildren: 0.05,
                delayChildren: 0.1
            }
        }
    }

    const itemVariants: Variants = {
        hidden: {
            opacity: 0,
            y: -8,
            filter: "blur(4px)"
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: 0.6,
                ease: [0.28, 0, 0.63, 1]
            }
        }
    }

    const submenuVariants: Variants = {
        hidden: {
            opacity: 0,
            y: -10,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: [0.28, 0, 0.63, 1],
                staggerChildren: 0.05
            }
        },
        exit: {
            opacity: 0,
            y: -10,
            scale: 0.95,
            transition: {
                duration: 0.2,
                ease: [0.28, 0, 0.63, 1]
            }
        }
    }

    const mobileMenuVariants: Variants = {
        closed: {
            opacity: 0,
            height: 0,
            transition: {
                duration: 0.35,
                ease: [0.28, 0, 0.63, 1],
                when: "afterChildren"
            }
        },
        open: {
            opacity: 1,
            height: "100vh",
            transition: {
                duration: 0.35,
                ease: [0.28, 0, 0.63, 1],
                when: "beforeChildren",
                staggerChildren: 0.04,
                delayChildren: 0.1
            }
        }
    }

    // Helper function to generate consistent class names
    const getThemeClasses = () => ({
        nav: isDark ? 'bg-[#0a0a0af3]' : 'bg-[#f7f7f715]',
        logo: isDark ? 'invert' : '',
        text: isDark ? 'text-[#e7e7ee]' : 'text-[#1d1d1f]',
        textHover: isDark ? 'hover:text-[#ffffff]' : 'hover:text-black',
        icon: isDark ? 'text-[#e0e0f0]' : 'text-[#1d1d1f]',
        submenuBg: isDark ? 'bg-[#131313ea]' : 'bg-[#fbfbfdea]',
        submenuTitle: isDark ? 'text-[#eaeaf3]' : 'text-[#6e6e73]',
        submenuText: isDark ? 'text-[#eaeaf3]' : 'text-[#6e6e73]',
        submenuTextHover: isDark ? 'hover:text-[#ece8e8]' : 'hover:text-[#1f1f1f]',
        mobileBg: isDark ? 'bg-[#121213]' : 'bg-[#fbfbfd]',
        mobileText: isDark ? 'text-[#e9e9f5]' : 'text-[#1d1d1f]',
        mobileTextHover: isDark ? 'hover:text-white' : 'hover:text-black'
    })

    const getCurrentMobileMenu = () => {
        if (mobileSubmenuStack.length === 0) {
            return navigationData.navItems
        }

        const currentItem = navigationData.navItems.find(
            item => item.label === mobileSubmenuStack[mobileSubmenuStack.length - 1]
        )

        return currentItem?.submenu?.sections.flatMap(section =>
            section.items.map(item => ({
                ...item,
                hasSubmenu: false
            }))
        ) || []
    }

    const themeClasses = getThemeClasses()

    return (
        <>
            <motion.nav
                className={`sticky top-0 z-[3000] backdrop-blur-xl ${themeClasses.nav}`}
                style={{
                    backdropFilter: 'blur(20px)'
                }}
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                aria-label="Global"
            >
                <motion.div className="border-b border-black/10">
                    <div className="max-w-[980px] mx-auto px-4 lg:px-0">
                        <div className="flex items-center justify-between h-[44px]">
                            {/* Waves Lab Logo */}
                            <motion.div
                                className="flex-shrink-0"
                                variants={itemVariants}
                            >
                                <motion.a
                                    href="/"
                                    className={`w-[24px] h-[24px] cursor-pointer opacity-80 flex items-center justify-center ${themeClasses.logo}`}
                                    whileHover={{ scale: 1.05, opacity: 1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <img src={logo} alt="Logo" />
                                </motion.a>
                            </motion.div>

                            {/* Desktop Navigation Links */}
                            <motion.div
                                className="hidden lg:flex items-center space-x-8"
                                variants={itemVariants}
                            >
                                {navigationData.navItems.map((item, index) => (
                                    <div
                                        key={item.label}
                                        className={`relative ${index}`}
                                        onMouseEnter={() => item.hasSubmenu && handleMouseEnter(item.label)}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        <motion.a
                                            href={item.to}
                                            className={`text-[12px] font-normal ${themeClasses.text} ${themeClasses.textHover} cursor-pointer leading-[1.33337] tracking-[-0.01em] py-2`}
                                            whileHover={{ scale: 1.02, y: -1 }}
                                            transition={{ duration: 0.2, ease: [0.28, 0, 0.63, 1] }}
                                        >
                                            {item.label}
                                        </motion.a>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Icons */}
                            <motion.div
                                className="flex items-center space-x-4"
                                variants={itemVariants}
                            >
                                {/* Search Icon */}
                                <motion.a
                                    href='/search'
                                    className={`p-1 ${themeClasses.icon} cursor-pointer`}
                                    whileHover={{ scale: 1.1, opacity: 1 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="Search"
                                >
                                    <svg className="w-[15px] h-[44px]" fill="none" stroke="currentColor" viewBox="0 0 15 44">
                                        <path d="m14.298,27.202l-3.87-3.87c0.701-0.929 1.122-2.081 1.122-3.332c0-3.06-2.489-5.55-5.55-5.55c-3.06,0-5.55,2.49-5.55,5.55s2.49,5.55 5.55,5.55c1.251,0 2.403-0.421 3.332-1.122l3.87,3.87c0.151,0.151 0.35,0.228 0.549,0.228s0.398-0.077 0.549-0.228c0.301-0.301 0.301-0.789 0-1.096z M1.55,20c0-2.454 1.997-4.45 4.45-4.45s4.45,1.996 4.45,4.45s-1.997,4.45-4.45,4.45s-4.45-1.996-4.45-4.45z" strokeWidth="0" fill="currentColor" />
                                    </svg>
                                </motion.a>

                                <motion.a
                                    href='/auth'
                                    className={`p-1 ${themeClasses.icon} cursor-pointer`}
                                    whileHover={{ scale: 1.1, opacity: 1 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="User Account"
                                >
                                    <User2 size={16} />
                                </motion.a>

                                {/* Shopping Bag Icon */}
                                <motion.a
                                    href='/store'
                                    className={`p-1 ${themeClasses.icon} cursor-pointer`}
                                    whileHover={{ scale: 1.1, opacity: 1 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="Shopping Bag"
                                >
                                    <ShoppingBagIcon size={16} />
                                </motion.a>

                                {/* Mobile Menu Button */}
                                <motion.button
                                    className={`lg:hidden p-1 ${themeClasses.icon} cursor-pointer`}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    aria-label="Menu"
                                >
                                    <motion.svg
                                        className="w-[18px] h-[18px]"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 18 18"
                                        animate={isMenuOpen ? { rotate: 180 } : { rotate: 0 }}
                                        transition={{ duration: 0.3, ease: [0.28, 0, 0.63, 1] }}
                                    >
                                        <motion.path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1}
                                            d="M2 5h14"
                                            animate={isMenuOpen ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
                                        />
                                        <motion.path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1}
                                            d="M2 9h14"
                                            animate={isMenuOpen ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
                                        />
                                        <motion.path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1}
                                            d="M2 13h14"
                                            animate={isMenuOpen ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
                                        />
                                        <motion.path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1}
                                            d="M4.5 4.5l9 9M13.5 4.5l-9 9"
                                            animate={isMenuOpen ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                                        />
                                    </motion.svg>
                                </motion.button>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Desktop Submenu */}
                <AnimatePresence>
                    {hoveredItem && (
                        <motion.div
                            variants={submenuVariants}
                            className={`absolute z-[3000] top-full left-0 w-full ${themeClasses.submenuBg} backdrop-blur-xl border-b border-black/10 shadow-lg`}
                            style={{
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                            }}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onMouseEnter={() => {
                                if (hoverTimeout) clearTimeout(hoverTimeout)
                            }}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="max-w-[980px] mx-auto px-4 lg:px-0 py-8">
                                {(() => {
                                    const item = navigationData.navItems.find(nav => nav.label === hoveredItem)
                                    if (!item?.submenu) return null

                                    return (
                                        <div className="grid grid-cols-3 gap-8">
                                            {item.submenu.sections.map((section, sectionIndex) => (
                                                <motion.div
                                                    key={section.title}
                                                    variants={itemVariants}
                                                    custom={sectionIndex}
                                                >
                                                    <h3 className={`text-[12px] font-semibold ${themeClasses.submenuTitle} uppercase tracking-[0.06em] mb-3`}>
                                                        {section.title}
                                                    </h3>
                                                    <ul className="space-y-2">
                                                        {section.items.map((subItem, itemIndex) => (
                                                            <motion.li
                                                                key={subItem.label}
                                                                variants={itemVariants}
                                                                custom={itemIndex}
                                                            >
                                                                <motion.a
                                                                    href={subItem.to}
                                                                    className={`text-[24px] font-semibold ${themeClasses.submenuText} ${themeClasses.submenuTextHover} cursor-pointer leading-[1.16667] tracking-[-0.022em] block py-1`}
                                                                    whileHover={{ x: 4 }}
                                                                    transition={{ duration: 0.2, ease: [0.28, 0, 0.63, 1] }}
                                                                >
                                                                    {subItem.label}
                                                                </motion.a>
                                                            </motion.li>
                                                        ))}
                                                    </ul>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )
                                })()}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className={`lg:hidden fixed inset-0 top-[44px] ${themeClasses.mobileBg} z-40 overflow-y-auto`}
                        variants={mobileMenuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                    >
                        <div className="px-4 py-6">
                            {/* Back button for submenus */}
                            {mobileSubmenuStack.length > 0 && (
                                <motion.button
                                    className={`flex items-center text-[21px] font-semibold ${themeClasses.mobileText} mb-6`}
                                    onClick={handleMobileBack}
                                    whileHover={{ x: -4 }}
                                >
                                    <ChevronLeftIcon size={24} className="mr-2" />
                                </motion.button>
                            )}

                            {/* Menu items */}
                            <div className="space-y-1 pb-8">
                                {getCurrentMobileMenu().map((item, index) => (
                                    <motion.div
                                        key={item.label}
                                        variants={itemVariants}
                                        custom={index}
                                    >
                                        <motion.button
                                            className={`w-full text-left text-[28px] font-semibold ${themeClasses.mobileText} ${themeClasses.mobileTextHover} py-4 cursor-pointer leading-[1.14286] tracking-[-0.022em] flex items-center justify-between`}
                                            onClick={() => {
                                                if ('hasSubmenu' in item && item.hasSubmenu) {
                                                    handleMobileSubmenu(item.label)
                                                } else {
                                                    // Navigate to the URL
                                                    window.location.href = item.to
                                                }
                                            }}
                                            whileHover={{ x: 4 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            {item.label}
                                        </motion.button>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar