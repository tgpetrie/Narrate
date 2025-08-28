
import React from 'react';

export const Slide6Visual: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8">
            <h2 className="text-3xl font-bold text-center mb-12">Reimagining Remittances</h2>
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 items-center gap-8">
                {/* OLD WAY */}
                <div className="text-center p-6 border border-gray-700 rounded-lg bg-gray-900/50 h-full">
                    <h3 className="text-xl font-bold text-gray-400 mb-4">Traditional Method</h3>
                    <div className="text-4xl font-bold text-red-500 mb-2">7-10%</div>
                    <div className="text-gray-500 mb-4">High Fees</div>
                    <div className="text-4xl font-bold text-yellow-500 mb-2">Days</div>
                    <div className="text-gray-500">to Arrive</div>
                </div>

                {/* ARROW */}
                <div className="flex justify-center">
                    <svg width="100%" height="auto" viewBox="0 0 100 50" className="neon-glow-pink">
                         <defs>
                            <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{ stopColor: '#8B00FF' }} />
                                <stop offset="50%" style={{ stopColor: '#FF5E00' }} />
                                <stop offset="100%" style={{ stopColor: '#FF3B9F' }} />
                            </linearGradient>
                         </defs>
                         <path d="M 0,25 L 80,25 M 70,15 L 90,25 L 70,35" stroke="url(#arrowGradient)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                
                {/* BHABIT WAY */}
                <div className="text-center p-6 border-2 gradient-border rounded-lg bg-black/50 h-full">
                    <h3 className="text-xl font-bold gradient-text mb-4">The BHABIT Way</h3>
                    <div className="text-4xl font-bold text-green-400 mb-2 neon-glow-white">0.5%</div>
                    <div className="text-white mb-4">Low, Transparent Fee</div>
                    <div className="text-4xl font-bold text-cyan-400 mb-2 neon-glow-white">Instantly</div>
                    <div className="text-white">Available to Spend</div>
                </div>
            </div>
        </div>
    );
};
