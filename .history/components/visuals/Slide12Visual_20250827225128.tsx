
import React from 'react';

const ValueProp: React.FC<{
  icon: string;
  title: string;
  description: string;
  impact: string;
  color: string;
  position: string;
  delay: number;
}> = ({ icon, title, description, impact, color, position, delay }) => (
  <div className={`absolute ${position} w-64 animation-delay-${delay}`}>
    <div className={`relative p-4 rounded-2xl bg-gradient-to-br from-${color}-900/40 to-${color}-800/20 backdrop-blur-sm border border-${color}-500/30 shadow-xl hover:border-${color}-400/50 transition-all duration-300 hover:scale-105 group`}>
      <div className="text-center mb-3">
        <div className={`text-3xl mb-2 p-2 rounded-lg bg-${color}-500/20 text-${color}-400 group-hover:bg-${color}-500/30 transition-colors inline-block`}>
          {icon}
        </div>
        <h4 className="font-bold text-white text-sm">{title}</h4>
      </div>

      <p className="text-xs text-gray-300 leading-tight mb-3 text-center">{description}</p>

      <div className={`text-center p-2 rounded-lg bg-${color}-500/10 border border-${color}-500/20`}>
        <div className="text-sm font-bold text-white">{impact}</div>
      </div>

      <div className={`absolute inset-0 bg-gradient-to-r from-${color}-500/5 to-${color}-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    </div>
  </div>
);

const ImpactMetric: React.FC<{ value: string; label: string; color: string; delay: number }> = ({ value, label, color, delay }) => (
  <div className={`p-3 rounded-lg bg-gradient-to-br from-${color}-900/30 to-${color}-800/20 border border-${color}-500/30 text-center animation-delay-${delay}`}>
    <div className={`text-xl font-bold text-${color}-400 mb-1`}>{value}</div>
    <div className="text-xs text-gray-300">{label}</div>
  </div>
);

export const Slide12Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-orange-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Our Value Proposition</h2>
          <p className="text-gray-400">Transforming connectivity into financial inclusion</p>
        </div>

        {/* Central BHABIT Value */}
        <div className="relative flex justify-center mb-12">
          <div className="relative">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex items-center justify-center shadow-2xl">
              <div className="w-36 h-36 rounded-full bg-black/80 flex flex-col items-center justify-center">
                <div className="text-5xl mb-2">💎</div>
                <div className="text-lg font-bold text-white">BHABIT</div>
                <div className="text-xs text-gray-300">Value</div>
              </div>
            </div>
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border border-pink-500/20 animate-ping animation-delay-500"></div>
            <div className="absolute inset-4 rounded-full border border-orange-500/20 animate-ping animation-delay-1000"></div>
          </div>
        </div>

        {/* Value Propositions */}
        <ValueProp
          icon="⚡"
          title="Instant Payments"
          description="Guaranteed, immediate transactions with complete transparency"
          impact="50-80% cost reduction"
          color="purple"
          position="top-8 left-8 md:top-16 md:left-16"
          delay={300}
        />

        <ValueProp
          icon="💰"
          title="Fair Capital Access"
          description="Credit based on real business metrics, not abstract scores"
          impact="15-20% APR"
          color="pink"
          position="top-8 right-8 md:top-16 md:right-16"
          delay={500}
        />

        <ValueProp
          icon="📈"
          title="Growth Oriented"
          description="Designed for business expansion and financial stability"
          impact="85% retention rate"
          color="orange"
          position="bottom-8 left-8 md:bottom-16 md:left-16"
          delay={700}
        />

        <ValueProp
          icon="🤝"
          title="Cultural Respect"
          description="Technology that serves culture, not the other way around"
          impact="Trusted by communities"
          color="cyan"
          position="bottom-8 right-8 md:bottom-16 md:right-16"
          delay={900}
        />

        <ValueProp
          icon="�️"
          title="Safer & Cheaper"
          description="Advanced security with transparent, competitive fees"
          impact="95% fraud reduction"
          color="green"
          position="top-1/2 left-4 md:left-8"
          delay={1100}
        />

        {/* Key Impact Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <ImpactMetric value="50-80%" label="Cost Reduction" color="purple" delay={1300} />
          <ImpactMetric value="15-20%" label="Fair APR" color="pink" delay={1400} />
          <ImpactMetric value="95%" label="Fraud Reduction" color="orange" delay={1500} />
          <ImpactMetric value="4.8/5" label="User Satisfaction" color="cyan" delay={1600} />
        </div>

        {/* Value Flow */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 text-center">
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">🔄</span>
            <span className="text-sm">Connectivity</span>
          </div>
          <div className="hidden md:block text-purple-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">💎</span>
            <span className="text-sm">BHABIT Value</span>
          </div>
          <div className="hidden md:block text-purple-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">�</span>
            <span className="text-sm">Inclusion</span>
          </div>
        </div>
      </div>

      {/* Floating data points */}
      <div className="absolute top-12 left-12 w-2 h-2 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-pink-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-700 opacity-65"></div>
      <div className="absolute bottom-12 right-12 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-75"></div>
    </div>
  );
};
