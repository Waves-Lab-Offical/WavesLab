import { UserButton, useUser } from "@clerk/clerk-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Variants } from "framer-motion";
import AOS from 'aos';
import 'aos/dist/aos.css';

interface ProfileProps {
    isDark?: boolean;
}

const Profile = ({ isDark = false }: ProfileProps) => {
    const { isSignedIn, user } = useUser();
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax effects
    const headerY = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const headerOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    // Initialize AOS
    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: false,
            mirror: true,
            anchorPlacement: 'top-bottom',
            offset: 120
        });

        // Refresh AOS when component mounts
        AOS.refresh();

        return () => {
            AOS.refresh();
        };
    }, []);

    // Apple-inspired theme styles
    const themeStyles = {
        background: isDark
            ? "bg-black"
            : "bg-gray-50",
        cardBackground: isDark
            ? "bg-gray-900/80 backdrop-blur-xl"
            : "bg-white/80 backdrop-blur-xl",
        sectionBackground: isDark
            ? "bg-gray-800/50"
            : "bg-gray-50/80",
        text: {
            primary: isDark ? "text-white" : "text-gray-900",
            secondary: isDark ? "text-gray-300" : "text-gray-600",
            muted: isDark ? "text-gray-500" : "text-gray-400"
        },
        border: isDark ? "border-gray-700/50" : "border-gray-200/50",
        divider: isDark ? "border-gray-800" : "border-gray-100",
        glass: isDark 
            ? "bg-gray-900/30 backdrop-blur-2xl border border-gray-700/20"
            : "bg-white/30 backdrop-blur-2xl border border-gray-200/20"
    };

    // Enhanced animation variants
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

    const cardVariants: Variants = {
        hidden: { 
            opacity: 0, 
            y: 60,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        },
        hover: {
            y: -8,
            scale: 1.02,
            transition: {
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const avatarVariants: Variants = {
        hidden: { 
            scale: 0,
            rotate: -180,
            opacity: 0 
        },
        visible: {
            scale: 1,
            rotate: 0,
            opacity: 1,
            transition: {
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.3
            }
        },
        hover: {
            scale: 1.1,
            rotate: 5,
            transition: {
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const textVariants: Variants = {
        hidden: { 
            opacity: 0, 
            y: 20,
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

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const floatingVariants: Variants = {
        animate: {
            y: [0, -10, 0],
            transition: {
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse" as const
            }
        }
    };

    if (!isSignedIn) {
        return (
            <AnimatePresence>
                <motion.div 
                    className={`flex h-screen w-full items-center justify-center p-4 ${themeStyles.background}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        className={`p-8 md:p-12 rounded-3xl ${themeStyles.glass} shadow-2xl w-full max-w-md text-center relative overflow-hidden`}
                    >
                        {/* Floating background elements */}
                        <motion.div
                            className="absolute top-4 right-4 w-20 h-20 bg-blue-500/10 rounded-full"
                            variants={floatingVariants}
                            animate="animate"
                        />
                        <motion.div
                            className="absolute bottom-4 left-4 w-16 h-16 bg-purple-500/10 rounded-full"
                            variants={floatingVariants}
                            animate="animate"
                            transition={{ delay: 1 }}
                        />

                        <motion.div 
                            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center relative"
                            variants={avatarVariants}
                            whileHover="hover"
                        >
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"
                                animate={{
                                    scale: [1, 1.1, 1],
                                    opacity: [0.7, 0.9, 0.7]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                            <svg className="w-12 h-12 text-white relative z-10" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                        </motion.div>

                        <motion.h2 
                            className={`text-3xl font-bold mb-3 ${themeStyles.text.primary} bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}
                            variants={textVariants}
                        >
                            Sign In Required
                        </motion.h2>
                        <motion.p 
                            className={`${themeStyles.text.secondary} leading-relaxed text-base`}
                            variants={textVariants}
                        >
                            Please sign in to access your account dashboard and manage your profile settings.
                        </motion.p>
                    </motion.div>
                </motion.div>
            </AnimatePresence>
        );
    }

    return (
        <motion.div 
            ref={containerRef}
            className={`min-h-screen ${themeStyles.background} transition-all duration-500 relative overflow-hidden`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Animated background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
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

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 relative z-10">
                {/* Profile Header Card */}
                <motion.div
                    style={{ y: headerY, opacity: headerOpacity }}
                    className={`${themeStyles.glass} rounded-3xl shadow-2xl p-8 mb-8 relative overflow-hidden`}
                    variants={cardVariants}
                    whileHover="hover"
                    data-aos="fade-up"
                    data-aos-duration="1000"
                >
                    {/* Card glow effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl"
                        animate={{
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />

                    <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-8 relative z-10">
                        <motion.div
                            className="relative flex-shrink-0"
                            variants={avatarVariants}
                            whileHover="hover"
                        >
                            {/* Avatar glow ring */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-1"
                                animate={{
                                    rotate: 360,
                                    scale: [1, 1.05, 1]
                                }}
                                transition={{
                                    rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                                }}
                            >
                                <div className={`w-28 h-28 ${themeStyles.background} rounded-full p-1`}>
                                    <img
                                        src={user.imageUrl}
                                        alt="Profile"
                                        className="w-full h-full rounded-full object-cover"
                                    />
                                </div>
                            </motion.div>

                            {/* Status indicator */}
                            <motion.div 
                                className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 1, type: "spring", stiffness: 200 }}
                                whileHover={{ scale: 1.2 }}
                            >
                                <motion.svg 
                                    className="w-4 h-4 text-white" 
                                    fill="currentColor" 
                                    viewBox="0 0 20 20"
                                    animate={{ rotate: [0, 360] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                >
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </motion.svg>
                            </motion.div>
                        </motion.div>

                        <motion.div 
                            className="flex-1 text-center sm:text-left w-full min-w-0"
                            variants={staggerContainer}
                        >
                            <motion.h2 
                                className={`text-4xl font-bold ${themeStyles.text.primary} mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent`}
                                variants={textVariants}
                            >
                                {user.fullName || "User Account"}
                            </motion.h2>
                            <motion.p 
                                className={`${themeStyles.text.secondary} text-lg mb-4`}
                                variants={textVariants}
                            >
                                {user.primaryEmailAddress?.emailAddress}
                            </motion.p>
                            <motion.div 
                                className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4"
                                variants={textVariants}
                            >
                                <motion.span 
                                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg`}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <motion.div 
                                        className="w-3 h-3 bg-white rounded-full mr-2"
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                    Active
                                </motion.span>
                                <span className={`${themeStyles.text.muted} text-sm`}>
                                    Member since {new Date(user.createdAt || Date.now()).getFullYear()}
                                </span>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Account Information Grid */}
                <motion.div 
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
                    variants={staggerContainer}
                >
                    {/* Personal Information */}
                    <motion.div
                        className={`${themeStyles.glass} rounded-3xl shadow-xl relative overflow-hidden`}
                        variants={cardVariants}
                        whileHover="hover"
                        data-aos="fade-right"
                        data-aos-duration="1000"
                        data-aos-delay="200"
                    >
                        <div className="p-8">
                            <motion.h3 
                                className={`text-2xl font-bold ${themeStyles.text.primary} mb-6 flex items-center`}
                                variants={textVariants}
                            >
                                <motion.div
                                    className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mr-3 flex items-center justify-center"
                                    whileHover={{ rotate: 180 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                    </svg>
                                </motion.div>
                                Personal Information
                            </motion.h3>
                            <div className="space-y-4">
                                {[
                                    { label: "Name", value: user.fullName || "Not provided" },
                                    { label: "Username", value: user.username || "Not set" }
                                ].map((item, index) => (
                                    <motion.div
                                        key={item.label}
                                        className={`p-4 rounded-2xl ${themeStyles.sectionBackground} hover:bg-opacity-80 transition-all duration-300`}
                                        variants={textVariants}
                                        whileHover={{ x: 10, scale: 1.02 }}
                                        data-aos="fade-up"
                                        data-aos-delay={300 + index * 100}
                                    >
                                        <p className={`text-sm ${themeStyles.text.muted} mb-2 font-medium`}>{item.label}</p>
                                        <p className={`font-semibold ${themeStyles.text.primary} text-lg`}>
                                            {item.value}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div
                        className={`${themeStyles.glass} rounded-3xl shadow-xl relative overflow-hidden`}
                        variants={cardVariants}
                        whileHover="hover"
                        data-aos="fade-left"
                        data-aos-duration="1000"
                        data-aos-delay="400"
                    >
                        <div className="p-8">
                            <motion.h3 
                                className={`text-2xl font-bold ${themeStyles.text.primary} mb-6 flex items-center`}
                                variants={textVariants}
                            >
                                <motion.div
                                    className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg mr-3 flex items-center justify-center"
                                    whileHover={{ rotate: 180 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </motion.div>
                                Contact Information
                            </motion.h3>
                            <motion.div
                                className={`p-4 rounded-2xl ${themeStyles.sectionBackground} hover:bg-opacity-80 transition-all duration-300`}
                                variants={textVariants}
                                whileHover={{ x: 10, scale: 1.02 }}
                                data-aos="fade-up"
                                data-aos-delay="500"
                            >
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-3 sm:space-y-0">
                                    <div className="min-w-0 flex-1">
                                        <p className={`text-sm ${themeStyles.text.muted} mb-2 font-medium`}>Email</p>
                                        <p className={`font-semibold ${themeStyles.text.primary} text-lg break-all sm:break-normal`}>
                                            {user.primaryEmailAddress?.emailAddress}
                                        </p>
                                    </div>
                                    <motion.span 
                                        className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg`}
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        Primary
                                    </motion.span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Account Management */}
                <motion.div
                    className={`${themeStyles.glass} rounded-3xl shadow-xl relative overflow-hidden`}
                    variants={cardVariants}
                    whileHover="hover"
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="600"
                >
                    <div className="p-8">
                        <motion.h3 
                            className={`text-2xl font-bold ${themeStyles.text.primary} mb-6 flex items-center`}
                            variants={textVariants}
                        >
                            <motion.div
                                className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mr-3 flex items-center justify-center"
                                whileHover={{ rotate: 180 }}
                                transition={{ duration: 0.3 }}
                            >
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </motion.div>
                            Account Management
                        </motion.h3>
                        <motion.div
                            className={`p-6 rounded-2xl ${themeStyles.sectionBackground} hover:bg-opacity-80 transition-all duration-300 cursor-pointer group`}
                            variants={textVariants}
                            whileHover={{ x: 10, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 min-w-0 flex-1">
                                    <motion.div 
                                        className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </motion.div>
                                    <div className="min-w-0">
                                        <p className={`font-bold ${themeStyles.text.primary} text-lg`}>Account Settings</p>
                                        <p className={`text-sm ${themeStyles.text.muted}`}>Manage your account preferences and security</p>
                                    </div>
                                </div>
                                <motion.div 
                                    className="flex-shrink-0 ml-4"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <UserButton
                                        afterSignOutUrl="/"
                                        appearance={{
                                            elements: {
                                                userButtonAvatarBox: "w-12 h-12",
                                                userButtonTrigger: "rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                                            }
                                        }}
                                    />
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.div
                    className="mt-12 text-center px-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="800"
                >
                    <motion.div
                        className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${themeStyles.glass} ${themeStyles.text.muted}`}
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </motion.div>
                        <span className="text-sm font-medium">Your account information is encrypted and secure</span>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Profile;