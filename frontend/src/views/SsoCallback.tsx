import { useEffect } from "react";
import { useClerk } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

const RedirectHandler = () => {
    const { handleRedirectCallback } = useClerk();
    const navigate = useNavigate();

    useEffect(() => {
        // Handle callback with no extra params
        handleRedirectCallback({}).then(() => {
            navigate("/profile");
        });
    }, [handleRedirectCallback, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black">
            <div className="text-center space-y-4 animate-fade-in">
                <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
                <h1 className="text-lg font-medium text-gray-800 dark:text-gray-200">
                    Signing you in…
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Please wait while we complete the sign‑in process.
                </p>
            </div>
        </div>
    );
};

export default RedirectHandler;