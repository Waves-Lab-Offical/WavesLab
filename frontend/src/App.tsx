import { Route, Routes } from "react-router-dom";
import Home from "./views/Home";
import NotFound from "./views/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";
import Auth from "./views/Auth";
import RedirectHandler from "./views/SsoCallback";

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
                <Route path="/" element={<Home isDark={isDark} />} />
                <Route path="/auth" element={<Auth isDark={isDark} />} />
                <Route path="/sso-callback" element={<RedirectHandler />} />
                <Route path="*" element={<NotFound isDark={isDark} />} />
            </Routes>
            <Footer isdark={isDark} setIsDark={setIsDark} />
        </>
    );
};

export default App;
