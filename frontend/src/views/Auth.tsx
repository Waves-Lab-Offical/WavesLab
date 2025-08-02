import { useState, useEffect } from "react";
import { useSignIn, useSignUp } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

interface AuthProps {
    isDark: boolean;
}

const Auth = ({ isDark }: AuthProps) => {
    const [step, setStep] = useState<"email" | "password" | "verify" | "forgot" | "captcha">("email");
    const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");
    const [captchaToken, setCaptchaToken] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    const { signIn, setActive: setSignInActive } = useSignIn();
    const { signUp, setActive: setSignUpActive } = useSignUp();
    const navigate = useNavigate();

    // Simulated CAPTCHA component
    const CaptchaComponent = () => {
        const [captchaCode, setCaptchaCode] = useState("");
        const [generatedCode, setGeneratedCode] = useState("");

        useEffect(() => {
            // Generate random 6-character captcha
            const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
            let result = "";
            for (let i = 0; i < 6; i++) {
                result += chars.charAt(Math.floor(Math.random() * chars.length));
            }

            const chars2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" + result;
            let result2 = result;
            for (let i = 0; i < 6; i++) {
                result2 += chars2.charAt(Math.floor(Math.random() * chars2.length));
            }
            
            setGeneratedCode(result2);
        }, []);

        const handleCaptchaSubmit = () => {
            if (captchaCode.toUpperCase() === generatedCode) {
                setCaptchaToken("captcha_verified");
                setStep("password");
            } else {
                setError("Incorrect CAPTCHA. Please try again.");
                // Regenerate captcha
                const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
                let result = "";
                for (let i = 0; i < 6; i++) {
                    result += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                setGeneratedCode(result);
                setCaptchaCode("");
            }
        };

        return (
            <div className="space-y-4">
                <div className={`p-4 rounded-xl border-2 text-center font-mono text-2xl tracking-widest
                    ${isDark ? "bg-gray-800 border-gray-600 text-white" : "bg-gray-100 border-gray-300 text-gray-900"}
                `} style={{
                    background: isDark 
                        ? `linear-gradient(135deg, #1f2937 0%, #374151 100%)` 
                        : `linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)`,
                    textShadow: "1px 1px 2px rgba(0,0,0,0.1)"
                }}>
                    {generatedCode}
                </div>
                <input
                    type="text"
                    placeholder="Enter CAPTCHA code"
                    value={captchaCode}
                    onChange={(e) => setCaptchaCode(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border-0 text-sm backdrop-blur-md transition-all
                        ${isDark
                            ? "bg-white/10 text-white placeholder-gray-300 focus:bg-white/20"
                            : "bg-black/5 text-gray-900 placeholder-gray-500 focus:bg-black/10"}
                        focus:outline-none focus:ring-2 focus:ring-blue-400/50`}
                />
                <button
                    onClick={handleCaptchaSubmit}
                    className="w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                        background: isDark 
                            ? "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" 
                            : "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)",
                        color: "white",
                        boxShadow: "0 8px 32px rgba(59, 130, 246, 0.3)"
                    }}
                >
                    Verify
                </button>
            </div>
        );
    };

    // Handle OAuth
    const handleOAuth = async (provider: "oauth_google" | "oauth_apple") => {
        try {
            if (mode === "signIn") {
                await signIn?.authenticateWithRedirect({
                    strategy: provider,
                    redirectUrl: "/sso-callback",
                    redirectUrlComplete: "/",
                });
            } else {
                await signUp?.authenticateWithRedirect({
                    strategy: provider,
                    redirectUrl: "/sso-callback",
                    redirectUrlComplete: "/",
                });
            }
        } catch (err) {
            setError("OAuth sign in failed.");
        }
    };

    // Step 1 → Email next (with CAPTCHA check)
    const handleEmailNext = async () => {
        setError(null);
        if (!email) return setError("Enter a valid email address.");
        
        // For demo purposes, always require CAPTCHA for new users
        if (mode === "signUp" || Math.random() > 0.5) {
            setStep("captcha");
        } else {
            setStep("password");
        }
    };

    // Step 2 → Handle sign in / sign up
    const handlePasswordSubmit = async () => {
        setLoading(true);
        setError(null);
        try {
            if (mode === "signIn") {
                const result = await signIn?.create({
                    identifier: email,
                    password,
                    ...(captchaToken && { captchaToken })
                });
                if (result?.status === "complete") {
                    await setSignInActive?.({ session: result.createdSessionId });
                    navigate("/");
                } else {
                    setError("Invalid credentials or needs verification.");
                }
            } else {
                const result = await signUp?.create({
                    emailAddress: email,
                    password,
                    ...(captchaToken && { captchaToken })
                });
                if (result?.status === "complete") {
                    await setSignUpActive?.({ session: result.createdSessionId });
                    navigate("/");
                } else if (result?.status === "missing_requirements") {
                    setStep("verify");
                }
            }
        } catch (err: any) {
            if (err.errors?.[0]?.code === "captcha_invalid") {
                setStep("captcha");
                setError("Please complete the CAPTCHA verification.");
            } else {
                setError(err.errors?.[0]?.message || "Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    // Step 3 → Verify email code (sign up)
    const handleVerifyCode = async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await signUp?.attemptEmailAddressVerification({
                code,
            });
            if (result?.status === "complete") {
                await setSignUpActive?.({ session: result.createdSessionId });
                navigate("/");
            } else {
                setError("Invalid code. Please try again.");
            }
        } catch (err: any) {
            setError(err.errors?.[0]?.message || "Verification failed");
        } finally {
            setLoading(false);
        }
    };

    // Forgot password flow
    const handleForgotPassword = async () => {
        setLoading(true);
        setError(null);
        try {
            await signIn?.create({
                strategy: "reset_password_email_code",
                identifier: email,
            });
            setStep("verify");
        } catch (err: any) {
            setError(err.errors?.[0]?.message || "Failed to send reset email");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        setLoading(true);
        setError(null);
        try {
            await signIn?.attemptFirstFactor({
                strategy: "reset_password_email_code",
                code,
                password,
            });
            navigate("/");
        } catch (err: any) {
            setError(err.errors?.[0]?.message || "Reset failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                <div 
                    className="w-full max-w-md p-8 rounded-3xl shadow-2xl border backdrop-blur-xl"
                    style={{
                        background: isDark 
                            ? 'rgba(15, 23, 42, 0.8)' 
                            : 'rgba(255, 255, 255, 0.85)',
                        borderColor: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.15)',
                        boxShadow: isDark 
                            ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(59, 130, 246, 0.1)'
                            : '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(59, 130, 246, 0.1)'
                    }}
                >
                    {/* Logo + Title */}
                    <div className="text-center mb-8">
                        <div 
                            className="w-16 h-16 mx-auto mb-4 flex items-center justify-center"
                        >
                            <img src="/icon.png" className="w-16 h-16" />
                        </div>
                        <h1 className={`text-2xl font-medium mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {mode === "signIn" ? "Sign in to WavesLab" : "Create your WavesLab ID"}
                        </h1>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {mode === "signIn" ? "Welcome back" : "Join the WavesLab community"}
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div 
                            className="text-sm mb-4 px-4 py-3 rounded-xl backdrop-blur-md"
                            style={{
                                background: isDark 
                                    ? 'rgba(239, 68, 68, 0.1)' 
                                    : 'rgba(239, 68, 68, 0.1)',
                                color: isDark ? '#fca5a5' : '#dc2626',
                                border: `1px solid ${isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
                            }}
                        >
                            {error}
                        </div>
                    )}

                    {/* Step 1: Email */}
                    {step === "email" && (
                        <div className="space-y-4">
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl border-0 text-sm backdrop-blur-md transition-all
                                    ${isDark
                                        ? "bg-white/10 text-white placeholder-gray-300 focus:bg-white/20"
                                        : "bg-black/5 text-gray-900 placeholder-gray-500 focus:bg-black/10"}
                                    focus:outline-none focus:ring-2 focus:ring-blue-400/50`}
                            />
                            <button
                                onClick={handleEmailNext}
                                className="w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                                style={{
                                    background: isDark 
                                        ? "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" 
                                        : "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)",
                                    color: "white",
                                    boxShadow: "0 8px 32px rgba(59, 130, 246, 0.3)"
                                }}
                            >
                                Continue
                            </button>
                        </div>
                    )}

                    {/* CAPTCHA Step */}
                    {step === "captcha" && (
                        <div className="space-y-4">
                            <div className="text-center mb-4">
                                <h3 className={`text-lg font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    Security Verification
                                </h3>
                                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Please enter the code shown below
                                </p>
                            </div>
                            <CaptchaComponent />
                        </div>
                    )}

                    {/* Step 2: Password */}
                    {step === "password" && (
                        <div className="space-y-4">
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`w-full px-4 py-3 pr-12 rounded-xl border-0 text-sm backdrop-blur-md transition-all
                                        ${isDark
                                            ? "bg-white/10 text-white placeholder-gray-300 focus:bg-white/20"
                                            : "bg-black/5 text-gray-900 placeholder-gray-500 focus:bg-black/10"}
                                        focus:outline-none focus:ring-2 focus:ring-blue-400/50`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 text-sm ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            <button
                                onClick={handlePasswordSubmit}
                                disabled={loading}
                                className="w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                style={{
                                    background: isDark 
                                        ? "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" 
                                        : "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)",
                                    color: "white",
                                    boxShadow: "0 8px 32px rgba(59, 130, 246, 0.3)"
                                }}
                            >
                                {loading ? "Please wait..." : mode === "signIn" ? "Sign In" : "Sign Up"}
                            </button>
                            {mode === "signIn" && (
                                <p
                                    onClick={() => setStep("forgot")}
                                    className={`text-sm text-center cursor-pointer hover:underline transition-colors ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    Forgot password?
                                </p>
                            )}
                        </div>
                    )}

                    {/* Step 3: Verification Code */}
                    {step === "verify" && (
                        <div className="space-y-4">
                            <div className="text-center mb-4">
                                <h3 className={`text-lg font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    Verification Required
                                </h3>
                                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Enter the code sent to your email
                                </p>
                            </div>
                            <input
                                type="text"
                                placeholder="Enter verification code"
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl border-0 text-sm backdrop-blur-md transition-all
                                    ${isDark
                                        ? "bg-white/10 text-white placeholder-gray-300 focus:bg-white/20"
                                        : "bg-black/5 text-gray-900 placeholder-gray-500 focus:bg-black/10"}
                                    focus:outline-none focus:ring-2 focus:ring-blue-400/50`}
                            />
                            <button
                                onClick={mode === "signIn" ? handleResetPassword : handleVerifyCode}
                                disabled={loading}
                                className="w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                style={{
                                    background: isDark 
                                        ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" 
                                        : "linear-gradient(135deg, #059669 0%, #047857 100%)",
                                    color: "white",
                                    boxShadow: "0 8px 32px rgba(16, 185, 129, 0.3)"
                                }}
                            >
                                {loading ? "Verifying..." : "Verify"}
                            </button>
                        </div>
                    )}

                    {/* Forgot password → email step */}
                    {step === "forgot" && (
                        <div className="space-y-4">
                            <div className="text-center mb-4">
                                <h3 className={`text-lg font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    Reset Password
                                </h3>
                                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    Enter your email to receive a reset code
                                </p>
                            </div>
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl border-0 text-sm backdrop-blur-md transition-all
                                    ${isDark
                                        ? "bg-white/10 text-white placeholder-gray-300 focus:bg-white/20"
                                        : "bg-black/5 text-gray-900 placeholder-gray-500 focus:bg-black/10"}
                                    focus:outline-none focus:ring-2 focus:ring-blue-400/50`}
                            />
                            <button
                                onClick={handleForgotPassword}
                                disabled={loading}
                                className="w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                style={{
                                    background: isDark 
                                        ? "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" 
                                        : "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                                    color: "white",
                                    boxShadow: "0 8px 32px rgba(245, 158, 11, 0.3)"
                                }}
                            >
                                {loading ? "Sending..." : "Send Reset Code"}
                            </button>
                        </div>
                    )}

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className={`flex-grow h-px ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                        <span className={`px-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>or</span>
                        <div className={`flex-grow h-px ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                    </div>

                    {/* OAuth */}
                    <div className="space-y-3">
                        <button
                            onClick={() => handleOAuth("oauth_google")}
                            className="flex items-center justify-center w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md"
                            style={{
                                background: isDark 
                                    ? 'rgba(255, 255, 255, 0.1)' 
                                    : 'rgba(0, 0, 0, 0.05)',
                                color: isDark ? 'white' : '#374151',
                                border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'}`
                            }}
                        >
                            <svg className="h-5 w-5 mr-3" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            Continue with Google
                        </button>
                        
                        <button
                            onClick={() => handleOAuth("oauth_apple")}
                            className="flex items-center justify-center w-full py-3 rounded-xl font-medium text-sm transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                            style={{
                                background: isDark 
                                    ? "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)" 
                                    : "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)",
                                color: "white",
                                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
                            }}
                        >
                            <svg className="h-5 w-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                            </svg>
                            Continue with Apple
                        </button>
                    </div>

                    {/* Mode toggle */}
                    <p className={`text-sm mt-6 text-center ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        {mode === "signIn" ? "Don't have an account?" : "Already have an account?"}{" "}
                        <span
                            onClick={() => {
                                setMode(mode === "signIn" ? "signUp" : "signIn");
                                setStep("email");
                                setError(null);
                                setCaptchaToken("");
                            }}
                            className={`cursor-pointer hover:underline transition-colors ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}
                        >
                            {mode === "signIn" ? "Sign up" : "Sign in"}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Auth;