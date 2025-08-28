
import React from 'react';

export const Slide1Visual: React.FC = () => {
    return (
        <div className="text-center flex flex-col items-center justify-center animate-fade-in">
            <div className="relative w-48 h-48 mb-8">
                {/* Company Logo - Replace with your logo */}
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-10">
                    <img
                        src="/assets/logos/your-logo.png"
                        alt="BHABIT Logo"
                        className="w-24 h-24 object-contain drop-shadow-lg"
                        onError={(e) => {
                            // Fallback if logo doesn't exist
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                </div>

                {/* Animated background rings */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                <div className="absolute inset-4 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full blur-2xl opacity-50 animate-pulse delay-300"></div>
                <div className="absolute inset-8 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 rounded-full blur-xl opacity-60 animate-pulse delay-700"></div>

                {/* Main logo */}
                <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl">
                    <h1 className="text-9xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent neon-glow-white animate-bounce" style={{ fontFamily: "'Prosto One', sans-serif" }}>B</h1>
                </div>
            </div>

            {/* Animated title */}
            <div className="relative">
                <h2 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4 neon-glow-purple animate-pulse" style={{ fontFamily: "'Prosto One', sans-serif" }}>BHABIT</h2>
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg blur opacity-30 animate-pulse"></div>
            </div>

            <p className="text-2xl text-gray-300 neon-glow-cyan animate-fade-in delay-1000">Redefining Community Value</p>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-float opacity-60"></div>
                <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-float delay-500 opacity-80"></div>
                <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-pink-400 rounded-full animate-float delay-1000 opacity-70"></div>
            </div>
        </div>
    );
};
