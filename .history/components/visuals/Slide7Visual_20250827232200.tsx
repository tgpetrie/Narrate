
import React from 'react';

const CreditTier: React.FC<{
  tier: string;
  apr: string;
  features: string[];
  color: string;
  isBhabit?: boolean;
  delay: number;
}> = ({ tier, apr, features, color, isBhabit, delay }) => (
  <div className={`relative p-6 rounded-2xl bg-slate-800/60 backdrop-blur-sm border ${isBhabit ? 'border-purple-400/50 shadow-lg' : 'border-gray-700/50'} transition-all duration-500 hover:scale-105 group animation-delay-${delay}`}>
    <div className="text-center mb-4">
      <h3 className={`text-xl font-bold ${isBhabit ? 'text-white' : 'text-gray-300'} mb-2`}>{tier}</h3>
      <div className={`text-3xl font-bold ${isBhabit ? 'text-purple-400' : 'text-red-400'}`}>{apr}</div>
      <div className="text-sm text-gray-400">APR</div>
    </div>

    <div className="space-y-2">
      {features.map((feature) => (
        <div key={feature} className="flex items-center gap-2">
          <span className={`text-sm ${isBhabit ? 'text-green-400' : 'text-red-400'}`}>•</span>
          <span className="text-sm text-gray-300">{feature}</span>
        </div>
      ))}
    </div>

    {isBhabit && (
      <div className="absolute inset-0 bg-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    )}
  </div>
);

const MetricCard: React.FC<{ value: string; label: string; color: string; delay: number }> = ({ value, label, color, delay }) => (
  <div className={`p-4 rounded-xl bg-slate-800/40 border border-${color}-500/30 text-center animation-delay-${delay}`}>
    <div className={`text-2xl font-bold text-${color}-400 mb-1`}>{value}</div>
    <div className="text-sm text-gray-300">{label}</div>
  </div>
);

export const Slide7Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900/10 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Fair Capital Access</h2>
          <p className="text-gray-400">Breaking the cycle of high-interest debt</p>
        </div>

        {/* Credit Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <CreditTier
            tier="Informal Lenders"
            apr="60-120%"
            color="red"
            delay={200}
            features={[
              "High-risk loans",
              "Variable terms",
              "Limited transparency",
              "Debt cycle trap"
            ]}
          />

          <CreditTier
            tier="BHABIT Credit"
            apr="15-20%"
            color="purple"
            isBhabit={true}
            delay={400}
            features={[
              "Real business metrics",
              "Automated repayments",
              "Transparent terms",
              "Growth-oriented"
            ]}
          />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <MetricCard value="Real Metrics" label="Transaction history" color="emerald" delay={600} />
          <MetricCard value="Automated" label="Repayment process" color="blue" delay={700} />
          <MetricCard value="Growing" label="Credit limits" color="purple" delay={800} />
          <MetricCard value="Fair" label="Transparent rates" color="pink" delay={900} />
        </div>

        {/* Process Flow */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">📊</span>
            <span className="text-sm">Business Metrics</span>
          </div>
          <div className="hidden md:block text-purple-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">⚡</span>
            <span className="text-sm">Instant Approval</span>
          </div>
          <div className="hidden md:block text-purple-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">📈</span>
            <span className="text-sm">Growth Capital</span>
          </div>
        </div>
      </div>

      {/* Floating data points */}
      <div className="absolute top-8 left-8 w-2 h-2 bg-red-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-12 right-12 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-12 left-12 w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-700 opacity-65"></div>
    </div>
  );
};

const CreditTier: React.FC<{
  tier: string;
  apr: string;
  features: string[];
  color: string;
  isBhabit?: boolean;
  delay: number;
}> = ({ tier, apr, features, color, isBhabit, delay }) => (
  <div className={`relative p-6 rounded-2xl bg-gradient-to-br from-${color}-900/40 to-${color}-800/20 backdrop-blur-sm border ${isBhabit ? 'border-purple-400/50 shadow-xl shadow-purple-900/20' : 'border-gray-700/50'} transition-all duration-500 hover:scale-105 group animation-delay-${delay}`}>
    <div className="text-center mb-4">
      <h3 className={`text-xl font-bold ${isBhabit ? 'text-white' : 'text-gray-300'} mb-2`}>{tier}</h3>
      <div className={`text-3xl font-bold ${isBhabit ? 'text-purple-400' : 'text-red-400'}`}>{apr}</div>
      <div className="text-sm text-gray-400">APR</div>
    </div>

    <div className="space-y-2">
      {features.map((feature) => (
        <div key={feature} className="flex items-center gap-2">
          <span className={`text-sm ${isBhabit ? 'text-green-400' : 'text-red-400'}`}>•</span>
          <span className="text-sm text-gray-300">{feature}</span>
        </div>
      ))}
    </div>

    {isBhabit && (
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    )}
  </div>
);

const MetricCard: React.FC<{ value: string; label: string; color: string; delay: number }> = ({ value, label, color, delay }) => (
  <div className={`p-4 rounded-xl bg-gradient-to-br from-${color}-900/30 to-${color}-800/20 border border-${color}-500/30 text-center animation-delay-${delay}`}>
    <div className={`text-2xl font-bold text-${color}-400 mb-1`}>{value}</div>
    <div className="text-sm text-gray-300">{label}</div>
  </div>
);

export const Slide7Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-orange-900/20 to-purple-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Fair Capital Access</h2>
          <p className="text-gray-400">Breaking the cycle of high-interest debt</p>
        </div>

        {/* Credit Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <CreditTier
            tier="Informal Lenders"
            apr="60-120%"
            color="red"
            delay={200}
            features={[
              "High-risk loans",
              "Variable terms",
              "Limited transparency",
              "Debt cycle trap"
            ]}
          />

          <CreditTier
            tier="BHABIT Credit"
            apr="15-20%"
            color="purple"
            isBhabit={true}
            delay={400}
            features={[
              "Real business metrics",
              "Automated repayments",
              "Transparent terms",
              "Growth-oriented"
            ]}
          />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <MetricCard value="Real Metrics" label="Transaction history" color="emerald" delay={600} />
          <MetricCard value="Automated" label="Repayment process" color="blue" delay={700} />
          <MetricCard value="Growing" label="Credit limits" color="purple" delay={800} />
          <MetricCard value="Fair" label="Transparent rates" color="pink" delay={900} />
        </div>

        {/* Process Flow */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">📊</span>
            <span className="text-sm">Business Metrics</span>
          </div>
          <div className="hidden md:block text-purple-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">⚡</span>
            <span className="text-sm">Instant Approval</span>
          </div>
          <div className="hidden md:block text-purple-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">📈</span>
            <span className="text-sm">Growth Capital</span>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-8 left-8 w-2 h-2 bg-red-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-12 right-12 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-12 left-12 w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-700 opacity-65"></div>
    </div>
  );
};
