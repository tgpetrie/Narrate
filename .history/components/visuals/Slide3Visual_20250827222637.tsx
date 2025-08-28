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
};export const Slide3Visual: React.FC = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative p-4 md:p-8">
            <svg viewBox="0 0 1000 683" className="absolute w-full h-full opacity-10 -z-10 neon-glow-purple" preserveAspectRatio="xMidYMid meet">
                <path fill="none" stroke="#8B00FF" strokeWidth="4" d="M856.8,248.6c-2.3-0.6-4.7-1-7-1.1L824,242l-4.2-5.9l-2.4-0.6l-2,1.3l-2.6,3.1l-4.1,2.5l-4.1-0.2l-2.3-1.6l-2-2.3l-2.6-2l-2.6-0.2l-1.9,1.1l-1.9,2.4l-0.6,2.6l-3.3,2l-3.3-0.5l-0.8-2.6l-2.3-1.1l-2.3,1.3l-3.1,1.3l-3.3,0.2l-2.4-1.3l-1.4-2.4l0.2-2.8l-1.6-2.4l-2.8-1.3l-2.6,0.8l-3.1,3.5l-3,1.4l-2.4-0.6l-2.4-2.6l-1.7-2.6l0.5-2.6l-1.3-2.6l-3-1.4l-2.8,1.3l-2.3,3.3l-0.5,2.6l1.3,2.4l0.6,2.3l-1.1,2.2l-2.6,1.9l-2.4,0.2l-2.3-2.2l-1.4-2.4l0.2-2.4l-1.1-2.2l-2.6-1.1l-2.4,0.6l-2.4,2.3l-1.3,2.4l0.8,2.4l0.5,2.4l-1.1,2.2l-2.4,1.4l-2.4,0.2l-2.3-1.9l-1.4-2.2l-0.2-2.4l1.1-2.2l0.2-2.4l-1.3-2.2l-2.4-0.8l-2.3,1.1l-2.3,2.6l-1.3,2.4l0.6,2.3l0.3,2.4l-1,2.1l-2.3,1.3l-2.3,0.2l-2.2-1.8l-1.3-2.1l0.2-2.3l1.3-2.3l0.3-2.3l-1.1-2.1l-2.3-1l-2.3,0.8l-2.3,2.4l-1.3,2.3l0.8,2.3l0.5,2.3l-1.1,2.1l-2.3,1.3l-2.3,0.2l-2.2-1.8l-1.3-2.1l0.2-2.3l1.3-2.3l-1.4-1.3l-2.2,0.2l-2.2,1.8l-2.3,3.3l-2.8,2.8l-3.3,1.9l-3.5-0.2l-3-2.2l-2.4-2.8l-1.9-3.1l-1.4-3.5l-0.8-3.5l0.2-3.5l1.3-3.3l2.2-2.8l2.8-2.2l3.3-1.4l3.5-0.5l3.5,0.8l3.3,1.9l2.8,2.8l2.2,3.3l1.6,3.5l1.1,3.5l-2.3-1.3l-2.3,0.2l-2.2,1.8l-2.3,3.3l-2.8,2.8"/>
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                <Stat value="70%" label="Smartphone Users" icon="📱" />
                <Stat value="85%" label="Cash Transactions" icon="💵" />
                <Stat value="60%" label="Trust in Local Networks" icon="🤝" />
                <Stat value="40%" label="Digital Payment Adoption" icon="💳" />
            </div>
        </div>
    );
};