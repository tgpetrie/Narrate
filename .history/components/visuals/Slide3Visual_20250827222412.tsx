import React from 'react';

const Stat: React.FC<{ value: string; label: string; className?: string; icon: string; }> = ({ value, label, className, icon }) => (
    <div className={`relative p-4 rounded-xl bg-black/50 backdrop-blur-sm border border-purple-500/20 shadow-lg shadow-purple-900/20 ${className}`}>
        <div className="flex items-center gap-4">
            <div className="text-4xl neon-glow-white">{icon}</div>
            <div>
                <div className="text-4xl text-white font-bold" style={{ fontFamily: "'Prosto One', sans-serif" }}>{value}</div>
                <div className="text-sm text-gray-300 mt-1">{label}</div>
            </div>
        </div>
    </div>
);

export const Slide3Visual: React.FC = () => {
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