
import React from 'react';

const TrustIcon: React.FC<{ children: React.ReactNode, label: string }> = ({ children, label }) => (
    <div className="flex flex-col items-center space-y-2">
        <div className="w-16 h-16 rounded-full border border-orange-500/50 flex items-center justify-center bg-orange-500/10 text-orange-400 neon-glow-orange">
            {children}
        </div>
        <span className="text-sm text-gray-300">{label}</span>
    </div>
);

export const Slide2Visual: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-around p-8 gap-12">
            {/* Left side - Connected */}
            <div className="text-center p-8 border-2 border-blue-500/40 rounded-2xl bg-gradient-to-br from-blue-900/20 to-blue-800/10 flex-1 backdrop-blur-sm hover:border-blue-400/60 transition-all duration-300 hover:scale-105">
                <div className="text-7xl mb-6 animate-bounce">📱</div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3" style={{ fontFamily: "'Prosto One', sans-serif" }}>Broadly Connected</h3>
                <p className="text-gray-300 text-lg leading-relaxed">High smartphone penetration creates a digital foundation for financial innovation.</p>
                <div className="mt-4 flex justify-center">
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                </div>
            </div>
            
            {/* Center arrow */}
            <div className="flex flex-col items-center gap-4">
                <div className="text-5xl text-gray-400 animate-pulse">↔</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">Yet</div>
            </div>
            
            {/* Right side - Cash is King */}
            <div className="text-center p-8 border-2 border-orange-500/40 rounded-2xl bg-gradient-to-br from-orange-900/20 to-orange-800/10 flex-1 backdrop-blur-sm hover:border-orange-400/60 transition-all duration-300 hover:scale-105">
                <div className="text-7xl mb-6 animate-bounce delay-300">💵</div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent mb-3" style={{ fontFamily: "'Prosto One', sans-serif" }}>Cash is King</h3>
                <p className="text-gray-300 text-lg leading-relaxed">Daily life and local commerce still rely heavily on cash-based transactions.</p>
                <div className="mt-4 flex justify-center">
                    <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
                </div>
            </div>
            
            {/* Trust indicators */}
            <div className="w-full md:w-auto flex flex-row md:flex-col items-center justify-around md:justify-center gap-8 md:gap-4 mt-8 md:mt-0 md:ml-8">
                 <TrustIcon label="Family">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.176-5.97m5.176 5.97v-1a6 6 0 00-9-5.197m9 5.197c-3.333 0-6-2.686-6-6s2.667-6 6-6 6 2.686 6 6-2.667 6-6 6z" /></svg>
                 </TrustIcon>
                 <TrustIcon label="Community">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.25-.74-1.684M7 15h10M7 15v-4c0-1.105.895-2 2-2h4c1.105 0 2 .895 2 2v4M7 15a3 3 0 01-3-3V9a3 3 0 013-3h10a3 3 0 013 3v3a3 3 0 01-3 3M4 9h16" /></svg>
                 </TrustIcon>
            </div>
        </div>
    );
};
