import React, { useState } from 'react';

export const InteractiveVisual: React.FC = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        { title: "Payments", content: "Instant QR & NFC payments with zero fees" },
        { title: "Credit", content: "Fair rates based on real business metrics" },
        { title: "Support", content: "24/7 localized support in Spanish" }
    ];

    return (
        <div className="w-full h-full flex items-center justify-center p-8">
            <div className="bg-gradient-to-br from-purple-900/80 to-blue-900/80 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30 max-w-2xl w-full">
                <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-8 text-center">
                    BHABIT Features
                </h3>

                {/* Tab buttons */}
                <div className="flex gap-2 mb-6">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.title}
                            onClick={() => setActiveTab(index)}
                            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                                activeTab === index
                                    ? 'bg-purple-600 text-white shadow-lg'
                                    : 'bg-purple-900/50 text-purple-300 hover:bg-purple-800/50'
                            }`}
                        >
                            {tab.title}
                        </button>
                    ))}
                </div>

                {/* Tab content */}
                <div className="bg-black/30 rounded-lg p-6 min-h-[120px] flex items-center">
                    <p className="text-white text-lg text-center">
                        {tabs[activeTab].content}
                    </p>
                </div>

                {/* Animated indicator */}
                <div className="flex justify-center mt-6">
                    <div className="flex gap-2">
                        {tabs.map((tab, index) => (
                            <div
                                key={`indicator-${tab.title}`}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    activeTab === index ? 'bg-purple-400 scale-125' : 'bg-purple-700'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
