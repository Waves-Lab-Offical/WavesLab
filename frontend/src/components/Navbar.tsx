import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { ShoppingBagIcon, ChevronLeftIcon, User2, XIcon } from 'lucide-react'
import logo from '/icon.png'
import useNavContrast from '../hooks/useNavContrast'

// Strictly typed navigation structure
interface SubMenuItem {
    label: string
    to: string
    description?: string
    keywords?: any
}

interface NavItem {
    label: string
    to: string
    hasSubmenu: boolean
    keywords?: any
    submenu?: {
        sections: {
            title: string
            keywords?: any
            items: SubMenuItem[]
        }[]
    }
}

interface NavigationData {
    navItems: NavItem[]
}

interface SearchResult {
    label: string
    to: string
    category: string
    section?: string
    keywords?: any
}

const Navbar = (props: any) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [hoveredItem, setHoveredItem] = useState<string | null>(null)
    const [mobileSubmenuStack, setMobileSubmenuStack] = useState<string[]>([])
    const [hoverTimeout, setHoverTimeout] = useState<any>(null)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState<SearchResult[]>([])
    const [selectedResultIndex, setSelectedResultIndex] = useState(-1)

    const searchInputRef = useRef<HTMLInputElement>(null)

    const navContrastMode = useNavContrast()
    // Fixed dark mode state logic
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
    }

    // Create searchable items from navigation data
    const createSearchableItems = (): SearchResult[] => {
        const items: SearchResult[] = []

        navigationData.navItems.forEach(navItem => {
            // Add main nav item
            items.push({
                label: navItem.label,
                to: navItem.to,
                category: navItem.label
            })

            // Add submenu items
            if (navItem.submenu) {
                navItem.submenu.sections.forEach(section => {
                    section.items.forEach(item => {
                        items.push({
                            label: item.label,
                            to: item.to,
                            category: navItem.label,
                            section: section.title
                        })
                    })
                })
            }
        })

        return items
    }

    // Search function
    const performSearch = (query: string) => {
        if (!query.trim()) {
            setSearchResults([]);
            setSelectedResultIndex(-1);
            return;
        }

        const searchableItems = createSearchableItems();
        const lowerQuery = query.toLowerCase();

        const filtered = searchableItems.filter(item => {
            return (
                item.label.toLowerCase().includes(lowerQuery) ||
                item.category.toLowerCase().includes(lowerQuery) ||
                (item.section && item.section.toLowerCase().includes(lowerQuery)) ||
                (item.keywords && item.keywords.toLowerCase().includes(lowerQuery))
            )
        });

        setSearchResults(filtered.slice(0, 8)); // Limit to 8 results
        setSelectedResultIndex(-1);
    };

    // Handle search input change
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value
        setSearchQuery(query)
        performSearch(query)
    }

    // Handle search keyboard navigation
    const handleSearchKeyDown = (e: React.KeyboardEvent) => {
        if (!isSearchOpen) return

        switch (e.key) {
            case 'Escape':
                setIsSearchOpen(false)
                setSearchQuery('')
                setSearchResults([])
                setSelectedResultIndex(-1)
                break
            case 'ArrowDown':
                e.preventDefault()
                setSelectedResultIndex(prev =>
                    prev < searchResults.length - 1 ? prev + 1 : prev
                )
                break
            case 'ArrowUp':
                e.preventDefault()
                setSelectedResultIndex(prev => prev > 0 ? prev - 1 : -1)
                break
            case 'Enter':
                e.preventDefault()
                if (selectedResultIndex >= 0 && searchResults[selectedResultIndex]) {
                    window.location.href = searchResults[selectedResultIndex].to
                } else if (searchResults.length > 0) {
                    window.location.href = searchResults[0].to
                }
                break
        }
    }

    // Handle search open
    const openSearch = () => {
        setIsSearchOpen(true)
        setHoveredItem(null) // Close any open submenus
        setTimeout(() => {
            searchInputRef.current?.focus()
        }, 100)
    }

    // Handle search close
    const closeSearch = () => {
        setIsSearchOpen(false)
        setSearchQuery('')
        setSearchResults([])
        setSelectedResultIndex(-1)
    }

    // Handle result click
    const handleResultClick = (result: SearchResult) => {
        window.location.href = result.to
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
        if (isSearchOpen) return // Don't show submenus when search is open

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

    const searchVariants: Variants = {
        hidden: {
            opacity: 0,
            y: -10,
            scale: 0.98
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: [0.28, 0, 0.63, 1],
                staggerChildren: 0.03
            }
        },
        exit: {
            opacity: 0,
            y: -10,
            scale: 0.98,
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
        mobileTextHover: isDark ? 'hover:text-white' : 'hover:text-black',
        searchBg: isDark ? 'bg-[#131313f0]' : 'bg-[#fbfbfdf0]',
        searchInput: isDark ? 'bg-[#1a1a1a] text-[#e7e7ee] placeholder-[#8e8e93]' : 'bg-[#f2f2f7] text-[#1d1d1f] placeholder-[#8e8e93]',
        searchResult: isDark ? 'hover:bg-[#1a1a1a]' : 'hover:bg-[#f2f2f7]',
        searchResultSelected: isDark ? 'bg-[#1a1a1a]' : 'bg-[#f2f2f7]',
        searchCategory: isDark ? 'text-[#8e8e93]' : 'text-[#8e8e93]'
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
                                <motion.button
                                    onClick={openSearch}
                                    className={`p-1 ${themeClasses.icon} cursor-pointer`}
                                    whileHover={{ scale: 1.1, opacity: 1 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="Search"
                                >
                                    <svg className="w-[15px] h-[44px]" fill="none" stroke="currentColor" viewBox="0 0 15 44">
                                        <path d="m14.298,27.202l-3.87-3.87c0.701-0.929 1.122-2.081 1.122-3.332c0-3.06-2.489-5.55-5.55-5.55c-3.06,0-5.55,2.49-5.55,5.55s2.49,5.55 5.55,5.55c1.251,0 2.403-0.421 3.332-1.122l3.87,3.87c0.151,0.151 0.35,0.228 0.549,0.228s0.398-0.077 0.549-0.228c0.301-0.301 0.301-0.789 0-1.096z M1.55,20c0-2.454 1.997-4.45 4.45-4.45s4.45,1.996 4.45,4.45s-1.997,4.45-4.45,4.45s-4.45-1.996-4.45-4.45z" strokeWidth="0" fill="currentColor" />
                                    </svg>
                                </motion.button>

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
                    {hoveredItem && !isSearchOpen && (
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

                {/* Search Overlay */}
                <AnimatePresence>
                    {isSearchOpen && (
                        <motion.div
                            className={`absolute z-[3000] top-full left-0 w-full ${themeClasses.searchBg} backdrop-blur-xl border-b border-black/10 shadow-lg`}
                            style={{
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                            }}
                            variants={searchVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            <div className="max-w-[980px] mx-auto px-4 lg:px-0 py-6">
                                {/* Search Input */}
                                <div className="relative mb-6">
                                    <motion.input
                                        ref={searchInputRef}
                                        type="text"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        onKeyDown={handleSearchKeyDown}
                                        placeholder="Search Waves Lab..."
                                        className={`w-full px-4 py-3 rounded-lg ${themeClasses.searchInput} border-none outline-none text-[17px] font-normal`}
                                        variants={itemVariants}
                                    />
                                    <motion.button
                                        onClick={closeSearch}
                                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 ${themeClasses.icon} hover:opacity-70`}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <XIcon size={20} />
                                    </motion.button>
                                </div>

                                {/* Search Results */}
                                {searchQuery && (
                                    <motion.div
                                        className="space-y-1"
                                        variants={itemVariants}
                                    >
                                        {searchResults.length > 0 ? (
                                            <>
                                                <p className={`text-[12px] font-semibold ${themeClasses.submenuTitle} uppercase tracking-[0.06em] mb-4`}>
                                                    Search Results ({searchResults.length})
                                                </p>
                                                {searchResults.map((result, index) => (
                                                    <motion.div
                                                        key={`${result.to}-${index}`}
                                                        className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${selectedResultIndex === index
                                                            ? themeClasses.searchResultSelected
                                                            : themeClasses.searchResult
                                                            }`}
                                                        onClick={() => handleResultClick(result)}
                                                        variants={itemVariants}
                                                        custom={index}
                                                        whileHover={{ x: 4 }}
                                                        transition={{ duration: 0.2, ease: [0.28, 0, 0.63, 1] }}
                                                    >
                                                        <div className="flex flex-col">
                                                            <span className={`text-[17px] font-semibold ${themeClasses.text} leading-[1.2]`}>
                                                                {result.label}
                                                            </span>
                                                            <span className={`text-[14px] ${themeClasses.searchCategory} mt-1`}>
                                                                {result.section ? `${result.category} • ${result.section}` : result.category}
                                                            </span>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </>
                                        ) : (
                                            <motion.div
                                                className="text-center py-8"
                                                variants={itemVariants}
                                            >
                                                <p className={`text-[17px] ${themeClasses.searchCategory}`}>
                                                    No results found for "{searchQuery}"
                                                </p>
                                                <p className={`text-[14px] ${themeClasses.searchCategory} mt-2`}>
                                                    Try searching for products, support, or careers
                                                </p>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}

                                {/* Quick Links when no search query */}
                                {!searchQuery && (
                                    <motion.div
                                        className="space-y-4"
                                        variants={itemVariants}
                                    >
                                        <p className={`text-[12px] font-semibold ${themeClasses.submenuTitle} uppercase tracking-[0.06em] mb-4`}>
                                            Quick Links
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            {[
                                                { label: "WaveBooks", to: "/books", category: "Products" },
                                                { label: "WavePad", to: "/wavepad", category: "Products" },
                                                { label: "HeadPhones", to: "/headphones", category: "Products" },
                                                { label: "Store", to: "/store", category: "Shopping" },
                                                { label: "Support", to: "/support", category: "Help" },
                                                { label: "Careers", to: "/careers", category: "Jobs" }
                                            ].map((link, index) => (
                                                <motion.div
                                                    key={link.to}
                                                    className={`px-4 py-3 rounded-lg cursor-pointer ${themeClasses.searchResult}`}
                                                    onClick={() => handleResultClick(link)}
                                                    variants={itemVariants}
                                                    custom={index}
                                                    whileHover={{ x: 4 }}
                                                    transition={{ duration: 0.2, ease: [0.28, 0, 0.63, 1] }}
                                                >
                                                    <div className="flex flex-col">
                                                        <span className={`text-[17px] font-semibold ${themeClasses.text} leading-[1.2]`}>
                                                            {link.label}
                                                        </span>
                                                        <span className={`text-[14px] ${themeClasses.searchCategory} mt-1`}>
                                                            {link.category}
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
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

            {/* Search Overlay Background (Mobile/Desktop) */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        className="fixed inset-0 bg-black/20 z-[2999] lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeSearch}
                    />
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar