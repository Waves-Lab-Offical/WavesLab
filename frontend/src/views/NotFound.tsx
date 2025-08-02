import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface NotFoundProps {
    isDark: boolean;
}

const NotFound = ({ isDark }: NotFoundProps) => {
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    return (
        <div
            className={`min-h-screen transition-colors duration-500 ${
                isDark ? 'bg-[#0a0a0a] text-white' : 'bg-white text-gray-900'
            }`}
        >
            <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <div className="text-center max-w-2xl mx-auto">
                    {/* Error Message */}
                    <h1
                        className={`text-5xl font-semibold mb-8 leading-tight tracking-tight ${
                            isDark ? 'text-white' : 'text-gray-900'
                        }`}
                    >
                        The page you're looking
                        <br />
                        for can't be found.
                    </h1>

                    {/* Search Box */}
                    <div className="mb-8">
                        <div className="relative max-w-md mx-auto">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search
                                    className={`h-4 w-4 ${
                                        isDark ? 'text-gray-400' : 'text-gray-400'
                                    }`}
                                />
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        navigate(`/search?query=${search}`);
                                    }
                                }}
                                placeholder="Search waves-labs.com"
                                className={`w-full pl-11 pr-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300 ${
                                    isDark
                                        ? 'bg-[#1a1a1a] border-gray-700 text-white placeholder-gray-400'
                                        : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
                                }`}
                            />
                        </div>
                    </div>

                    {/* Site Map Link */}
                    <div>
                        <a
                            href="/site-map"
                            className={`text-sm hover:underline ${
                                isDark ? 'text-blue-400' : 'text-blue-600'
                            }`}
                        >
                            Or see our site map ›
                        </a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default NotFound;