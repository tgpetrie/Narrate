
import React from 'react';

const Benefit: React.FC<{ icon: string, text: string }> = ({ icon, text }) => (
    <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm">
            {icon}
        </div>
        <span>{text}</span>
    </div>
);

export const Slide5Visual: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-center gap-12 p-8">
            <div className="flex-1 max-w-sm w-full bg-gray-900/50 border border-purple-500/30 rounded-2xl p-6 shadow-lg shadow-purple-900/30">
                <div className="text-center mb-4">
                    <p className="text-gray-400">Tiendita de Ana</p>
                    <h3 className="text-2xl font-bold">New Payment Received</h3>
                </div>
                <div className="bg-black/30 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-400">Sale Amount</p>
                    <p className="text-4xl font-bold text-white">$100.00 <span className="text-lg text-gray-400">MXN</span></p>
                </div>
                 <div className="bg-black/30 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-400">Fees (Sponsored)</p>
                    <p className="text-xl text-green-400">-$0.00</p>
                </div>
                <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-1 rounded-lg">
                    <div className="bg-gray-900 rounded-md p-4">
                         <p className="text-sm text-gray-400">Net Settlement</p>
                         <p className="text-4xl font-bold text-white neon-glow-white">$100.00 <span className="text-lg text-gray-400">MXN</span></p>
                    </div>
                </div>
            </div>
            <div className="flex-1 max-w-sm space-y-6">
                <h2 className="text-3xl font-bold gradient-text">Familiar, But Better.</h2>
                <Benefit icon="⚡" text="Onboard and accept payments in minutes." />
                <Benefit icon="🤝" text="Maintains face-to-face trust." />
                <Benefit icon="💰" text="Flexible cash-out or digital balance options." />
                <Benefit icon="📈" text="Meets merchants where they are on their digital journey." />
            </div>
        </div>
    );
};
