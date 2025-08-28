
import React from 'react';

const CulturalBridge: React.FC<{
  title: string;
  traditional: string;
  digital: string;
  benefits: string[];
  color: string;
  position: string;
  delay: number;
}> = ({ title, traditional, digital, benefits, color, position, delay }) => (
  <div className={`absolute ${position} w-64 animation-delay-${delay}`}>
    <div className={`relative p-4 rounded-2xl bg-gradient-to-br from-${color}-900/40 to-${color}-800/20 backdrop-blur-sm border border-${color}-500/30 shadow-xl hover:border-${color}-400/50 transition-all duration-300 hover:scale-105 group`}>
      <h4 className="font-bold text-white text-sm mb-3 text-center">{title}</h4>

      <div className="space-y-3">
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">Traditional</div>
          <div className={`text-sm font-medium text-${color}-300`}>{traditional}</div>
        </div>

        <div className="flex items-center justify-center">
          <div className={`w-8 h-0.5 bg-${color}-500`}></div>
          <div className={`w-2 h-2 bg-${color}-500 rounded-full mx-2`}></div>
          <div className={`w-8 h-0.5 bg-${color}-500`}></div>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">Digital</div>
          <div className={`text-sm font-medium text-${color}-400`}>{digital}</div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-700/50">
        <div className="text-xs text-gray-400 mb-2">Benefits:</div>
        <div className="space-y-1">
          {benefits.map((benefit, index) => (
            <div key={benefit} className="flex items-center gap-2">
              <span className={`text-xs text-${color}-400`}>•</span>
              <span className="text-xs text-gray-300">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`absolute inset-0 bg-gradient-to-r from-${color}-500/5 to-${color}-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    </div>
  </div>
);

const CommunityNode: React.FC<{ emoji: string; label: string; x: number; y: number; delay: number }> = ({ emoji, label, x, y, delay }) => (
  <div
    className={`absolute w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/50 flex flex-col items-center justify-center text-lg animation-delay-${delay} hover:scale-110 transition-transform`}
    style={{
      left: `${x}%`,
      top: `${y}%`,
      transform: 'translate(-50%, -50%)'
    }} // eslint-disable-line react/style-prop-object
  >
    <div>{emoji}</div>
    <div className="text-xs text-gray-300 mt-1">{label}</div>
  </div>
);

export const Slide9Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-orange-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Technology Serving Culture</h2>
          <p className="text-gray-400">Digitizing community practices without disruption</p>
        </div>

        {/* Central Community Hub */}
        <div className="relative flex justify-center mb-12">
          <div className="relative">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex items-center justify-center shadow-2xl">
              <div className="w-32 h-32 rounded-full bg-black/50 flex flex-col items-center justify-center">
                <div className="text-4xl mb-2">🤝</div>
                <div className="text-sm font-bold text-white">Community</div>
                <div className="text-xs text-gray-300">Trust Network</div>
              </div>
            </div>
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border border-pink-500/20 animate-ping animation-delay-500"></div>
          </div>
        </div>

        {/* Cultural Bridges */}
        <CulturalBridge
          title="Tandas"
          traditional="Rotating Savings"
          digital="Digital Pool"
          benefits={["Automated reminders", "Transparent tracking", "Larger participation"]}
          color="purple"
          position="top-8 left-8 md:top-16 md:left-16"
          delay={300}
        />

        <CulturalBridge
          title="Local Networks"
          traditional="Word-of-mouth"
          digital="Trusted referrals"
          benefits={["Verified reviews", "Community ratings", "Trusted connections"]}
          color="pink"
          position="top-8 right-8 md:top-16 md:right-16"
          delay={500}
        />

        <CulturalBridge
          title="Payment Circles"
          traditional="Cash collections"
          digital="Instant transfers"
          benefits={["Real-time updates", "Secure transactions", "Broader reach"]}
          color="orange"
          position="bottom-8 left-8 md:bottom-16 md:left-16"
          delay={700}
        />

        <CulturalBridge
          title="Business Groups"
          traditional="Manual coordination"
          digital="Smart coordination"
          benefits={["Automated scheduling", "Digital agreements", "Performance tracking"]}
          color="cyan"
          position="bottom-8 right-8 md:bottom-16 md:right-16"
          delay={900}
        />

        {/* Community Nodes */}
        <CommunityNode emoji="👨‍👩‍👧‍👦" label="Families" x={25} y={35} delay={1100} />
        <CommunityNode emoji="🏪" label="Shops" x={75} y={35} delay={1200} />
        <CommunityNode emoji="🚗" label="Drivers" x={25} y={65} delay={1300} />
        <CommunityNode emoji="👩‍🍳" label="Vendors" x={75} y={65} delay={1400} />

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="arrowhead-community" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="var(--purple-500)" />
            </marker>
          </defs>
          {/* Lines connecting community nodes to center */}
          <line x1="25%" y1="35%" x2="50%" y2="50%" stroke="var(--purple-500)" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" markerEnd="url(#arrowhead-community)" />
          <line x1="75%" y1="35%" x2="50%" y2="50%" stroke="var(--pink-500)" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" markerEnd="url(#arrowhead-community)" />
          <line x1="25%" y1="65%" x2="50%" y2="50%" stroke="var(--orange-500)" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" markerEnd="url(#arrowhead-community)" />
          <line x1="75%" y1="65%" x2="50%" y2="50%" stroke="var(--cyan-500)" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" markerEnd="url(#arrowhead-community)" />
        </svg>
      </div>

      {/* Floating data points */}
      <div className="absolute top-12 left-12 w-2 h-2 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-pink-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-700 opacity-65"></div>
      <div className="absolute bottom-12 right-12 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-75"></div>
    </div>
  );
};
