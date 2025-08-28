import React from 'react';

interfaexport const MarketStatsVisual: React.FC<MarketStatsProps> = ({
  data = {}
}) => {
  const stats = {
    smartphoneUsers: (data as any).smartphoneUsers ?? 89,
    cashTransactions: (data as any).cashTransactions ?? 70,
    trustLocalNetworks: (data as any).trustLocalNetworks ?? 60,
    digitalAdoption: (data as any).digitalAdoption ?? 40
  };StatsProps {
  data?: {
    smartphoneUsers?: number;
    cashTransactions?: number;
    trustLocalNetworks?: number;
    digitalAdoption?: number;
  };
}

const StatCard: React.FC<{ value: number; label: string; icon: string; color: string }> = ({
  value, label, icon, color
}) => (
  <div className={`relative p-6 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-sm border border-${color}-500/30 shadow-xl shadow-${color}-900/20 hover:border-${color}-400/50 transition-all duration-300 hover:scale-105 group`}>
    <div className="flex items-center gap-4">
      <div className="text-5xl animate-pulse group-hover:animate-bounce">{icon}</div>
      <div className="flex-1">
        <div className="text-4xl text-white font-bold mb-2 font-prosto">
          {value}%
        </div>
        <div className={`text-sm text-${color}-300 font-medium mb-3`}>{label}</div>
        {/* Progress bar */}
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div
            className={`bg-gradient-to-r from-${color}-500 to-${color}-400 h-full rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    </div>
    <div className={`absolute inset-0 bg-gradient-to-r from-${color}-500/10 to-${color}-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
  </div>
);

export const MarketStatsVisual: React.FC<MarketStatsProps> = ({
  data = {}
}) => {
  const stats = {
    smartphoneUsers: data.smartphoneUsers ?? 89,
    cashTransactions: data.cashTransactions ?? 70,
    trustLocalNetworks: data.trustLocalNetworks ?? 60,
    digitalAdoption: data.digitalAdoption ?? 40
  };

  return (
    <div className="w-full h-full flex items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-blue-900/20 to-purple-900/20 rounded-3xl"></div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
        <StatCard value={stats.smartphoneUsers} label="Smartphone Users" icon="📱" color="cyan" />
        <StatCard value={stats.cashTransactions} label="Cash Transactions" icon="💵" color="blue" />
        <StatCard value={stats.trustLocalNetworks} label="Trust in Local Networks" icon="🤝" color="purple" />
        <StatCard value={stats.digitalAdoption} label="Digital Payment Adoption" icon="💳" color="pink" />
      </div>

      {/* Floating data points */}
      <div className="absolute top-10 left-10 w-3 h-3 bg-cyan-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce delay-700 opacity-65"></div>
    </div>
  );
};
