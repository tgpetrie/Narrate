
import React from 'react';

export const Slide13Visual: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 relative">
            <svg width="80%" viewBox="0 0 200 50" className="mb-8 neon-glow-pink">
                 <defs>
                    <linearGradient id="bridgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: '#8B00FF'}} />
                        <stop offset="50%" style={{stopColor: '#FF5E00'}} />
                        <stop offset="100%" style={{stopColor: '#FF3B9F'}} />
                    </linearGradient>
                </defs>
                <path d="M10 50 C 40 10, 160 10, 190 50" stroke="url(#bridgeGradient)" strokeWidth="4" fill="none" />
                <line x1="10" y1="50" x2="10" y2="40" stroke="url(#bridgeGradient)" strokeWidth="3" />
                <line x1="190" y1="50" x2="190" y2="40" stroke="url(#bridgeGradient)" strokeWidth="3" />
                <line x1="60" y1="50" x2="80" y2="21" stroke="url(#bridgeGradient)" strokeWidth="2" />
                <line x1="140" y1="50" x2="120" y2="21" stroke="url(#bridgeGradient)" strokeWidth="2" />
            </svg>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 neon-glow-white">
                Building financial bridges, not barriers.
            </h2>
            <p className="text-3xl gradient-text">Thank you.</p>

            {/* Company Logo - Bottom Right Corner */}
            <div className="absolute bottom-4 right-4">
                <img
                    src="/assets/logos/bhabit-logo.png"
                    alt="BHABIT Logo"
                    className="w-16 h-16 object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                    onError={(e) => {
                        // Fallback: show text logo if image doesn't exist
                        e.currentTarget.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className = 'w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-lg';
                        fallback.textContent = 'B';
                        e.currentTarget.parentElement?.appendChild(fallback);
                    }}
                />
            </div>
        </div>
    );
};
