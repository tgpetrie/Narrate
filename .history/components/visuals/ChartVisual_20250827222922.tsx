import React from 'react';

export const ChartVisual: React.FC = () => {
    return (
        <div className="w-full h-full flex items-center justify-center p-8">
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-xl p-8 border border-cyan-500/30 max-w-4xl w-full">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Market Growth Projection</h3>

                {/* Simple bar chart example */}
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <span className="text-cyan-300 w-20 text-right">2024</span>
                        <div className="flex-1 bg-slate-700 rounded-full h-8">
                            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full w-3/4 flex items-center justify-end pr-2">
                                <span className="text-white text-sm font-bold">75%</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-cyan-300 w-20 text-right">2025</span>
                        <div className="flex-1 bg-slate-700 rounded-full h-8">
                            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full w-9/10 flex items-center justify-end pr-2">
                                <span className="text-white text-sm font-bold">90%</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-cyan-300 w-20 text-right">2026</span>
                        <div className="flex-1 bg-slate-700 rounded-full h-8">
                            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full w-full flex items-center justify-end pr-2">
                                <span className="text-white text-sm font-bold">100%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
