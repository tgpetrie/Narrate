import React from 'react';

const Stat: React.FC<{ value: string; label: string; className?: string; icon: string; }> = ({ value, label, className, icon }) => (
    <div className={`relative p-6 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-sm border border-cyan-500/30 shadow-xl shadow-cyan-900/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 ${className}`}>
        <div className="flex items-center gap-4">
            <div className="text-5xl animate-pulse">{icon}</div>
            <div>
                <div className="text-4xl text-white font-bold mb-2" style={{ fontFamily: "'Prosto One', sans-serif" }}>{value}</div>
                <div className="text-sm text-cyan-300 font-medium">{label}</div>
            </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
    </div>
);

export const Slide3Visual: React.FC = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative p-4 md:p-8">
            {/* Background with animated gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-blue-900/20 to-purple-900/20 rounded-3xl"></div>
            
            {/* Animated background elements */}
            <svg viewBox="0 0 1000 683" className="absolute w-full h-full opacity-20 -z-10" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3"/>
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2"/>
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3"/>
                    </linearGradient>
                </defs>
                <path fill="url(#grad1)" d="M100,200 Q300,100 500,200 T900,200 L900,400 Q700,500 500,400 T100,400 Z"/>
                <circle cx="200" cy="150" r="80" fill="#06b6d4" opacity="0.1" className="animate-pulse"/>
                <circle cx="800" cy="250" r="60" fill="#3b82f6" opacity="0.1" className="animate-pulse delay-300"/>
                <circle cx="150" cy="350" r="40" fill="#8b5cf6" opacity="0.1" className="animate-pulse delay-700"/>
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
                <Stat value="89%" label="Smartphone Users" icon="📱" className="hover:shadow-cyan-500/25" />
                <Stat value="70%" label="Cash Transactions" icon="💵" className="hover:shadow-blue-500/25" />
                <Stat value="60%" label="Trust in Local Networks" icon="🤝" className="hover:shadow-purple-500/25" />
                <Stat value="40%" label="Digital Payment Adoption" icon="💳" className="hover:shadow-pink-500/25" />
            </div>
            
            {/* Floating data points */}
            <div className="absolute top-10 left-10 w-3 h-3 bg-cyan-400 rounded-full animate-bounce opacity-60"></div>
            <div className="absolute top-20 right-20 w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-300 opacity-70"></div>
            <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce delay-700 opacity-65"></div>
        </div>
    );
};