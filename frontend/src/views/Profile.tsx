import { UserButton, useUser } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProfileProps {
    isDark?: boolean;
}

const Profile = ({ isDark }: ProfileProps) => {
    const { isSignedIn, user } = useUser();

    if (!isSignedIn) {
        return (
            <AnimatePresence>
                <motion.div 
                    className="flex h-screen w-full items-center justify-center bg-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="text-center max-w-sm mx-auto px-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="w-16 h-16 mx-auto mb-12 bg-black rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                        </div>

                        <h2 className="text-2xl font-light text-black mb-6">
                            Sign In Required
                        </h2>
                        <p className="text-gray-600 text-base leading-relaxed font-light">
                            Please sign in to access your profile.
                        </p>
                    </motion.div>
                </motion.div>
            </AnimatePresence>
        );
    }

    return (
        <motion.div 
            className={`${isDark && 'invert-100'} min-h-screen bg-white`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="max-w-2xl mx-auto px-8 py-32">
                
                {/* Profile Header */}
                <motion.div
                    className="text-center mb-32"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="mb-12">
                        <img
                            src={user.imageUrl}
                            alt="Profile"
                            className="w-24 h-24 rounded-full mx-auto mb-8 border border-gray-200"
                        />
                        
                        <h1 className="text-3xl font-light text-black mb-4">
                            {user.fullName || "User Account"}
                        </h1>
                        
                        <p className="text-gray-600 text-lg font-light">
                            {user.primaryEmailAddress?.emailAddress}
                        </p>
                    </div>
                </motion.div>

                {/* Information Sections */}
                <motion.div
                    className="space-y-24"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    
                    {/* Personal Information */}
                    <div className="border-t border-gray-100 pt-16">
                        <h3 className="text-xl font-light text-black mb-12">
                            Personal Information
                        </h3>
                        
                        <div className="space-y-8">
                            <div>
                                <p className="text-sm text-gray-500 mb-2 font-medium uppercase tracking-wide">
                                    Name
                                </p>
                                <p className="text-lg text-black font-light">
                                    {user.fullName || "Not provided"}
                                </p>
                            </div>
                            
                            <div>
                                <p className="text-sm text-gray-500 mb-2 font-medium uppercase tracking-wide">
                                    Username
                                </p>
                                <p className="text-lg text-black font-light">
                                    {user.username || "Not set"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="border-t border-gray-100 pt-16">
                        <h3 className="text-xl font-light text-black mb-12">
                            Contact Information
                        </h3>
                        
                        <div className="space-y-8">
                            <div>
                                <p className="text-sm text-gray-500 mb-2 font-medium uppercase tracking-wide">
                                    Email Address
                                </p>
                                <p className="text-lg text-black font-light">
                                    {user.primaryEmailAddress?.emailAddress}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Account Management */}
                    <div className="border-t border-gray-100 pt-16">
                        <h3 className="text-xl font-light text-black mb-12">
                            Account Management
                        </h3>
                        
                        <div className="flex items-center justify-between py-4">
                            <div>
                                <p className="text-lg text-black font-light mb-1">
                                    Account Settings
                                </p>
                                <p className="text-sm text-gray-500 font-light">
                                    Manage your account preferences
                                </p>
                            </div>
                            
                            <UserButton
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        userButtonAvatarBox: "w-10 h-10",
                                        userButtonTrigger: "rounded-full"
                                    }
                                }}
                            />
                        </div>
                    </div>

                </motion.div>

                {/* Footer */}
                <motion.div
                    className="mt-32 text-center border-t border-gray-100 pt-16"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <p className="text-sm text-gray-400 font-light">
                        Member since {new Date(user.createdAt || Date.now()).getFullYear()}
                    </p>
                </motion.div>
                
            </div>
        </motion.div>
    );
};

export default Profile;