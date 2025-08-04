import { Route, Routes, Navigate } from "react-router-dom";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import Home from "./views/Home";
import NotFound from "./views/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";
import Auth from "./views/Auth";
import RedirectHandler from "./views/SsoCallback";
import Profile from "./views/Profile";
import SiteMap from "./views/SiteMap";

const App = () => {
    const [isDark, setIsDark] = useState(() => {
        const stored = localStorage.getItem("isDark");
        return stored === "true";
    });

    useEffect(() => {
        localStorage.setItem("isDark", isDark.toString());
    }, [isDark]);

    return (
        <>
            <Navbar isdark={isDark} />

            <Routes>
                {/* Public route */}
                <Route path="/" element={<Home isDark={isDark} />} />
                <Route path="/auth" element={<Auth isDark={isDark} />} />
                <Route path="/sso-callback" element={<RedirectHandler />} />
                <Route path="/site-map" element={<SiteMap isDark={isDark} />} />

                {/* Protected route: only visible if signed in */}
                <Route
                    path="/profile"
                    element={
                        <>
                            <SignedIn>
                                <Profile isDark={isDark} />
                            </SignedIn>
                            <SignedOut>
                                <Navigate to="/auth" replace />
                            </SignedOut>
                        </>
                    }
                />

                {/* Catch-all */}
                <Route path="*" element={<NotFound isDark={isDark} />} />
            </Routes>

            <Footer isdark={isDark} setIsDark={setIsDark} />
        </>
    );
};

export default App;