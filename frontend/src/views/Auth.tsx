// Auth.tsx — Fixed Clerk custom flow with Apple-style theme
import { useState, useEffect } from 'react';
import {
    useSignIn,
    useSignUp,
    useUser,
    AuthenticateWithRedirectCallback,
} from '@clerk/clerk-react';
import { useNavigate, useLocation } from 'react-router-dom';

export interface AuthProps {
    isDark: boolean;
}

export default function Auth({ isDark }: AuthProps) {
    const { isLoaded: siLd, signIn, setActive: activateSignIn } = useSignIn();
    const { isLoaded: suLd, signUp, setActive: activateSignUp } = useSignUp();
    const { user } = useUser();
    const nav = useNavigate();
    const loc = useLocation();

    const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
    const [step, setStep] = useState<'initial' | 'verify' | 'forgot' | 'reset'>('initial');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Redirect to profile when already signed in
    useEffect(() => {
        if (user && loc.pathname !== '/sso-callback') {
            nav('/profile', { replace: true });
        }
    }, [user, loc.pathname]);

    if (!siLd || !suLd) {
        return (
            <div className={`h-screen w-screen flex items-center justify-center ${isDark ? 'bg-black text-white' : 'bg-white text-black'
                }`}>
                <p className="text-sm font-medium animate-pulse">Loading authentication…</p>
            </div>
        );
    }

    // Handle OAuth redirect callback
    if (loc.pathname === '/sso-callback') {
        return <AuthenticateWithRedirectCallback />;
    }

    if (user) return null;

    // === CLERK SUBMIT HANDLERS ===

    const handleOAuth = async (provider: 'google') => {
        setError(null);
        setLoading(true);
        try {
            await signIn.authenticateWithRedirect({
                strategy: `oauth_${provider}`,
                redirectUrl: '/sso-callback',
                redirectUrlComplete: '/profile', // Fixed: use redirectUrlComplete instead
            });
        } catch (err: any) {
            console.error(err);
            setError(`OAuth sign‑in failed`);
            setLoading(false);
        }
    };

    const dispatchInitial = async () => {
        setError(null);
        if (!email) return setError('Must enter email');
        setLoading(true);

        try {
            if (mode === 'signIn') {
                const res = await signIn.create({ identifier: email });
                if (res.status === 'complete') {
                    await activateSignIn({ session: res.createdSessionId! });
                    nav('/profile');
                } else if (res.status === 'needs_first_factor') {
                    setStep('reset');
                } else {
                    // Handle other statuses that might require verification
                    setStep('verify');
                }
            } else {
                const res = await signUp.create({ emailAddress: email, password });
                if (res.status === 'complete') {
                    await activateSignUp({ session: res.createdSessionId! });
                    nav('/profile');
                } else {
                    setStep('verify');
                }
            }
        } catch (e: any) {
            setError(e.errors?.[0]?.long_message || e.errors?.[0]?.message || 'Auth Failed');
        } finally {
            setLoading(false);
        }
    };

    const dispatchVerify = async () => {
        setError(null);
        setLoading(true);

        try {
            const res = mode === 'signUp'
                ? await signUp.attemptEmailAddressVerification({ code })
                : await signIn.attemptFirstFactor({ // Fixed: use attemptFirstFactor for sign-in
                    strategy: 'email_code',
                    code
                });

            if (res.status === 'complete') {
                await (mode === 'signUp'
                    ? activateSignUp({ session: res.createdSessionId! })
                    : activateSignIn({ session: res.createdSessionId! }));
                nav('/profile');
            } else {
                setError('Code invalid');
            }
        } catch (e: any) {
            setError(e.errors?.[0]?.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    const dispatchForgot = async () => {
        if (!email) return setError('Enter your email to reset password');
        setError(null);
        setLoading(true);

        try {
            await signIn.create({
                strategy: 'reset_password_email_code',
                identifier: email,
            });
            setStep('reset');
        } catch (e: any) {
            setError(e.errors?.[0]?.long_message || 'Reset failed');
        } finally {
            setLoading(false);
        }
    };

    const dispatchReset = async () => {
        setError(null);
        setLoading(true);

        try {
            const res = await signIn.attemptFirstFactor({
                strategy: 'reset_password_email_code',
                code,
                password,
            });

            if (res.status === 'complete') {
                await activateSignIn({ session: res.createdSessionId! });
                nav('/profile');
            } else {
                setError('Could not reset');
            }
        } catch (e: any) {
            setError(e.errors?.[0]?.long_message || 'Reset error');
        } finally {
            setLoading(false);
        }
    };

    // === JSX UI ===

    const baseClasses = isDark ? 'bg-black text-white' : 'bg-white text-black';
    const inputClasses = `w-full px-4 py-3 border rounded-lg text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${isDark
            ? 'bg-black border-gray-800 text-white placeholder-gray-500 focus:ring-white'
            : 'bg-white border-gray-300 text-black placeholder-gray-500'
        }`;
    const buttonClasses = `w-full px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed`;
    const primaryButtonClasses = `${buttonClasses} ${isDark
            ? 'bg-white text-black hover:bg-gray-100 focus:ring-white'
            : 'bg-black text-white hover:bg-gray-900 focus:ring-black'
        }`;
    const secondaryButtonClasses = `${buttonClasses} border ${isDark
            ? 'border-gray-800 text-white hover:bg-gray-900 focus:ring-white'
            : 'border-gray-300 text-black hover:bg-gray-50 focus:ring-black'
        }`;
        
    return (
        <div className={`min-h-screen flex flex-col items-center justify-center px-4 ${baseClasses}`}>
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold tracking-tight">Welcome to WavesLab</h1>
                </div> 

                {step === 'initial' && (
                    <div className="space-y-4">
                        {/* OAuth Buttons */}
                        <button
                            onClick={() => handleOAuth('google')}
                            disabled={loading}
                            className={secondaryButtonClasses}>
                            <div className="flex items-center justify-center gap-3">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                Continue with Google
                            </div>
                        </button>

                        <div className="relative my-6">
                            <div
                                className={`absolute inset-0 flex items-center ${isDark ? 'border-gray-500' : 'border-gray-900'
                                    }`}
                            >
                                <div className="w-full border-t"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className={`px-3 text-gray-500 ${baseClasses}`}>or</span>
                            </div>
                        </div>

                        {/* Email/Password Form */}
                        <div className="space-y-4">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className={inputClasses}
                            />
                            {mode === 'signUp' && (
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className={inputClasses}
                                />
                            )}

                            <div id="clerk-captcha" data-cl-theme={isDark ? 'dark' : 'light'} />

                            <button
                                onClick={dispatchInitial}
                                disabled={loading}
                                className={primaryButtonClasses}>
                                {loading ? 'Processing…' : mode === 'signIn' ? 'Sign In' : 'Sign Up'}
                            </button>
                        </div>

                        {mode === 'signIn' && (
                            <div className="text-center mt-4">
                                <button
                                    onClick={() => setStep('forgot')}
                                    className="text-sm text-gray-500 hover:text-current transition-colors">
                                    Forgot password?
                                </button>
                            </div>
                        )}

                        <div className="text-center mt-6 text-sm text-gray-500">
                            {mode === 'signIn' ? 'New here?' : 'Already have an account?'}{' '}
                            <button
                                onClick={() => {
                                    setMode(mode === 'signIn' ? 'signUp' : 'signIn');
                                    setError(null);
                                }}
                                className="text-current hover:underline font-medium">
                                {mode === 'signIn' ? 'Create account' : 'Sign In'}
                            </button>
                        </div>
                    </div>
                )}

                {step === 'verify' && (
                    <div className="space-y-4">
                        <div className="text-center mb-6">
                            <h2 className="text-lg font-semibold mb-2">Check your email</h2>
                            <p className="text-sm text-gray-500">
                                Enter the 6‑digit code sent to your email
                            </p>
                        </div>
                        <input
                            type="text"
                            value={code}
                            onChange={e => setCode(e.target.value)}
                            className={inputClasses}
                            placeholder="123456"
                            maxLength={6}
                        />
                        <button
                            onClick={dispatchVerify}
                            disabled={loading}
                            className={primaryButtonClasses}>
                            {loading ? 'Verifying…' : 'Verify Email'}
                        </button>
                    </div>
                )}

                {step === 'forgot' && (
                    <div className="space-y-4">
                        <div className="text-center mb-6">
                            <h2 className="text-lg font-semibold mb-2">Reset password</h2>
                            <p className="text-sm text-gray-500">
                                Enter your email to reset your password
                            </p>
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className={inputClasses}
                            placeholder="Email"
                        />
                        <button
                            onClick={dispatchForgot}
                            disabled={loading}
                            className={primaryButtonClasses}>
                            {loading ? 'Sending…' : 'Send Reset Code'}
                        </button>
                    </div>
                )}

                {step === 'reset' && (
                    <div className="space-y-4">
                        <div className="text-center mb-6">
                            <h2 className="text-lg font-semibold mb-2">Create new password</h2>
                            <p className="text-sm text-gray-500">
                                Enter the reset code and your new password
                            </p>
                        </div>
                        <input
                            type="text"
                            value={code}
                            onChange={e => setCode(e.target.value)}
                            placeholder="Reset code"
                            className={inputClasses}
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="New password"
                            className={inputClasses}
                        />
                        <button
                            onClick={dispatchReset}
                            disabled={loading}
                            className={primaryButtonClasses}>
                            {loading ? 'Resetting…' : 'Reset Password'}
                        </button>
                    </div>
                )}

                {error && (
                    <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200">
                        <p className="text-sm text-red-800 text-center">{error}</p>
                    </div>
                )}
            </div>
        </div>
    );
}