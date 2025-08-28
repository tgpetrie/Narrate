
import React from 'react';

const PlatformFeature: React.FC<{
  icon: string;
  title: string;
  description: string;
  color: string;
  position: string;
  delay: number;
}> = ({ icon, title, description, color, position, delay }) => (
  <div className={`absolute ${position} w-48 animate-fade-in-up`} style={{ animationDelay: `${delay}ms` }}>
    <div className={`relative p-4 rounded-2xl bg-gradient-to-br from-${color}-900/40 to-${color}-800/20 backdrop-blur-sm border border-${color}-500/30 shadow-xl hover:border-${color}-400/50 transition-all duration-300 hover:scale-105 group`}>
      <div className="flex items-start gap-3">
        <div className={`text-3xl p-2 rounded-lg bg-${color}-500/20 text-${color}-400 group-hover:bg-${color}-500/30 transition-colors`}>
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-white text-sm mb-1">{title}</h4>
          <p className="text-xs text-gray-300 leading-tight">{description}</p>
        </div>
      </div>
      <div className={`absolute inset-0 bg-gradient-to-r from-${color}-500/5 to-${color}-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    </div>
  </div>
);

const ConnectionLine: React.FC<{ from: string; to: string; color: string }> = ({ from, to, color }) => {
  const getX = (position: string) => {
    switch (position) {
      case 'wallet': return '20%';
      case 'merchant': return '80%';
      default: return '50%';
    }
  };

  const getY = (position: string) => {
    switch (position) {
      case 'wallet': return '80%';
      case 'merchant': return '80%';
      default: return '20%';
    }
  };

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      <defs>
        <marker id={`arrowhead-${color}`} markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={`var(--${color}-500)`} />
        </marker>
      </defs>
      <line
        x1={getX(from)}
        y1={getY(from)}
        x2={getX(to)}
        y2={getY(to)}
        stroke={`var(--${color}-500)`}
        strokeWidth="2"
        strokeDasharray="5,5"
        opacity="0.6"
        markerEnd={`url(#arrowhead-${color})`}
        className="animate-pulse"
      />
    </svg>
  );
};export const Slide4Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl h-full">
        {/* Central Platform Hub */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 via-orange-500 to-pink-500 flex items-center justify-center shadow-2xl animate-pulse">
              <div className="w-24 h-24 rounded-full bg-black/50 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-white">BHABIT</div>
                <div className="text-xs text-gray-300">Platform</div>
              </div>
            </div>
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border border-orange-500/20 animate-ping" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>

        {/* Platform Features */}
        <PlatformFeature
          icon="📱"
          title="Digital Wallet"
          description="Smart accounts with QR/NFC payments"
          color="purple"
          position="top-8 left-8 md:top-16 md:left-16"
          delay={200}
        />

        <PlatformFeature
          icon="🛡️"
          title="Secure Recovery"
          description="Your money is always safe, even if phone is lost"
          color="orange"
          position="top-8 right-8 md:top-16 md:right-16"
          delay={400}
        />

        <PlatformFeature
          icon="💸"
          title="Sponsored Fees"
          description="Transparent pricing with no hidden MDR surprises"
          color="pink"
          position="bottom-8 left-8 md:bottom-16 md:left-16"
          delay={600}
        />

        <PlatformFeature
          icon="⚡"
          title="Instant Authorization"
          description="Backed by Flexa collateral, eliminates chargebacks"
          color="cyan"
          position="bottom-8 right-8 md:bottom-16 md:right-16"
          delay={800}
        />

        {/* Connection Lines */}
        <ConnectionLine from="wallet" to="center" color="purple" />
        <ConnectionLine from="merchant" to="center" color="orange" />
        <ConnectionLine from="center" to="wallet" color="pink" />
        <ConnectionLine from="center" to="merchant" color="cyan" />

        {/* Merchant & Wallet Labels */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-32 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-2xl mb-2">
              🏪
            </div>
            <span className="text-sm text-gray-300">Merchant</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-orange-500/20 border border-orange-500/50 flex items-center justify-center text-2xl mb-2">
              👤
            </div>
            <span className="text-sm text-gray-300">Customer</span>
          </div>
        </div>
      </div>

      {/* Floating data points */}
      <div className="absolute top-12 left-12 w-2 h-2 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-orange-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-pink-400 rounded-full animate-bounce delay-700 opacity-65"></div>
      <div className="absolute bottom-12 right-12 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-75"></div>
    </div>
  );
};
