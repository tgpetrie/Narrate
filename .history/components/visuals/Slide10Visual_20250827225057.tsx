
import React from 'react';

const SecurityLayer: React.FC<{
  title: string;
  description: string;
  icon: string;
  color: string;
  position: string;
  delay: number;
}> = ({ title, description, icon, color, position, delay }) => (
  <div className={`absolute ${position} w-56 animation-delay-${delay}`}>
    <div className={`relative p-4 rounded-xl bg-gradient-to-br from-${color}-900/40 to-${color}-800/20 backdrop-blur-sm border border-${color}-500/30 shadow-lg hover:border-${color}-400/50 transition-all duration-300 hover:scale-105 group`}>
      <div className="flex items-start gap-3">
        <div className={`text-2xl p-2 rounded-lg bg-${color}-500/20 text-${color}-400 group-hover:bg-${color}-500/30 transition-colors`}>
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-white text-sm mb-1">{title}</h4>
          <p className="text-xs text-gray-300 leading-tight">{description}</p>
        </div>
      </div>
      <div className={`absolute inset-0 bg-gradient-to-r from-${color}-500/5 to-${color}-400/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    </div>
  </div>
);

const ComplianceMetric: React.FC<{ label: string; value: string; color: string; delay: number }> = ({ label, value, color, delay }) => (
  <div className={`p-3 rounded-lg bg-gradient-to-br from-${color}-900/30 to-${color}-800/20 border border-${color}-500/30 text-center animation-delay-${delay}`}>
    <div className={`text-lg font-bold text-${color}-400 mb-1`}>{value}</div>
    <div className="text-xs text-gray-300">{label}</div>
  </div>
);

export const Slide10Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-blue-900/20 to-purple-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Built on Trust & Integrity</h2>
          <p className="text-gray-400">Multi-layered security and compliance framework</p>
        </div>

        {/* Central Security Core */}
        <div className="relative flex justify-center mb-12">
          <div className="relative">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-green-600 via-blue-500 to-purple-500 flex items-center justify-center shadow-2xl">
              <div className="w-36 h-36 rounded-full bg-black/80 flex flex-col items-center justify-center">
                <div className="text-4xl mb-2">🔒</div>
                <div className="text-sm font-bold text-white">BHABIT</div>
                <div className="text-xs text-gray-300">Security Core</div>
              </div>
            </div>
            {/* Security rings */}
            <div className="absolute inset-0 rounded-full border-2 border-green-500/30 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border border-blue-500/20 animate-ping animation-delay-500"></div>
            <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-ping animation-delay-1000"></div>
          </div>
        </div>

        {/* Security Layers */}
        <SecurityLayer
          title="Regulatory Compliance"
          description="Aligned with Mexico's IFPE framework for fintech authorization"
          icon="📋"
          color="green"
          position="top-8 left-8 md:top-16 md:left-16"
          delay={300}
        />

        <SecurityLayer
          title="Identity Verification"
          description="Tiered KYC/KYB processes with robust AML screening"
          icon="🆔"
          color="blue"
          position="top-8 right-8 md:top-16 md:right-16"
          delay={500}
        />

        <SecurityLayer
          title="Fraud Prevention"
          description="Flexa collateral model eliminates chargebacks completely"
          icon="🛡️"
          color="purple"
          position="bottom-8 left-8 md:bottom-16 md:left-16"
          delay={700}
        />

        <SecurityLayer
          title="Data Protection"
          description="Full compliance with data retention and privacy laws"
          icon="🔐"
          color="cyan"
          position="bottom-8 right-8 md:bottom-16 md:right-16"
          delay={900}
        />

        {/* Compliance Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <ComplianceMetric label="Security Layers" value="4+" color="green" delay={1100} />
          <ComplianceMetric label="Compliance Rate" value="100%" color="blue" delay={1200} />
          <ComplianceMetric label="Fraud Reduction" value="95%" color="purple" delay={1300} />
          <ComplianceMetric label="Trust Score" value="A+" color="cyan" delay={1400} />
        </div>

        {/* Security Flow */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 text-center">
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">🔍</span>
            <span className="text-sm">Verify</span>
          </div>
          <div className="hidden md:block text-green-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">🛡️</span>
            <span className="text-sm">Protect</span>
          </div>
          <div className="hidden md:block text-green-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">✅</span>
            <span className="text-sm">Secure</span>
          </div>
        </div>
      </div>

      {/* Floating data points */}
      <div className="absolute top-12 left-12 w-2 h-2 bg-green-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-blue-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce delay-700 opacity-65"></div>
      <div className="absolute bottom-12 right-12 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-75"></div>
    </div>
  );
};
