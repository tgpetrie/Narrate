
import React from 'react';

const PhaseCard: React.FC<{
  phase: string;
  duration: string;
  goals: string[];
  metrics: { label: string; value: string }[];
  color: string;
  position: string;
  delay: number;
}> = ({ phase, duration, goals, metrics, color, position, delay }) => (
  <div className={`absolute ${position} w-72 animation-delay-${delay}`}>
    <div className={`relative p-6 rounded-2xl bg-gradient-to-br from-${color}-900/40 to-${color}-800/20 backdrop-blur-sm border border-${color}-500/30 shadow-xl hover:border-${color}-400/50 transition-all duration-300 hover:scale-105 group`}>
      <div className="text-center mb-4">
        <h3 className={`text-xl font-bold text-${color}-400 mb-1`}>{phase}</h3>
        <div className="text-sm text-gray-300">{duration}</div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-400 mb-2">Goals:</div>
        <div className="space-y-1">
          {goals.map((goal, index) => (
            <div key={goal} className="flex items-center gap-2">
              <span className={`text-xs text-${color}-400`}>•</span>
              <span className="text-xs text-gray-300">{goal}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {metrics.map((metric, index) => (
          <div key={metric.label} className="text-center">
            <div className={`text-lg font-bold text-${color}-400`}>{metric.value}</div>
            <div className="text-xs text-gray-300">{metric.label}</div>
          </div>
        ))}
      </div>

      <div className={`absolute inset-0 bg-gradient-to-r from-${color}-500/5 to-${color}-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
    </div>
  </div>
);

const CitySection: React.FC<{ name: string; density: string; potential: string; color: string; delay: number }> = ({ name, density, potential, color, delay }) => (
  <div className={`p-4 rounded-xl bg-gradient-to-br from-${color}-900/30 to-${color}-800/20 border border-${color}-500/30 animation-delay-${delay}`}>
    <div className="text-center">
      <h4 className="font-bold text-white text-sm mb-2">{name}</h4>
      <div className="space-y-1">
        <div className="text-xs text-gray-400">{density}</div>
        <div className={`text-sm font-medium text-${color}-400`}>{potential}</div>
      </div>
    </div>
  </div>
);

export const Slide11Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-purple-900/20 to-pink-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Strategic Expansion Plan</h2>
          <p className="text-gray-400">Measured approach to sustainable growth</p>
        </div>

        {/* Central Strategy Hub */}
        <div className="relative flex justify-center mb-12">
          <div className="relative">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-orange-600 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl">
              <div className="w-32 h-32 rounded-full bg-black/50 flex flex-col items-center justify-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="text-sm font-bold text-white">Mexico City</div>
                <div className="text-xs text-gray-300">Phase 1</div>
              </div>
            </div>
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-full border-2 border-orange-500/30 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border border-purple-500/20 animate-ping animation-delay-500"></div>
          </div>
        </div>

        {/* Implementation Phases */}
        <PhaseCard
          phase="Pilot Phase"
          duration="Months 1-3"
          goals={["Establish partnerships", "Onboard initial merchants", "Test payment flows"]}
          metrics={[
            { label: "Merchants", value: "500" },
            { label: "Users", value: "5K" }
          ]}
          color="orange"
          position="top-8 left-8 md:top-16 md:left-16"
          delay={300}
        />

        <PhaseCard
          phase="Growth Phase"
          duration="Months 4-6"
          goals={["Expand merchant network", "Optimize user experience", "Scale operations"]}
          metrics={[
            { label: "Merchants", value: "1K" },
            { label: "Users", value: "15K" }
          ]}
          color="purple"
          position="top-8 right-8 md:top-16 md:right-16"
          delay={500}
        />

        <PhaseCard
          phase="Scale Phase"
          duration="Months 7-12"
          goals={["Full market penetration", "Regional expansion prep", "Product optimization"]}
          metrics={[
            { label: "Merchants", value: "2K" },
            { label: "Users", value: "20K" }
          ]}
          color="pink"
          position="bottom-8 left-8 md:bottom-16 md:left-16"
          delay={700}
        />

        <PhaseCard
          phase="Optimization"
          duration="Month 12+"
          goals={["Data-driven improvements", "New feature development", "Market expansion"]}
          metrics={[
            { label: "Retention", value: "85%" },
            { label: "Satisfaction", value: "4.8/5" }
          ]}
          color="cyan"
          position="bottom-8 right-8 md:bottom-16 md:right-16"
          delay={900}
        />

        {/* City Districts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <CitySection
            name="Centro Histórico"
            density="High merchant density"
            potential="High"
            color="orange"
            delay={1100}
          />
          <CitySection
            name="Polanco"
            density="Medium-high density"
            potential="High"
            color="purple"
            delay={1200}
          />
          <CitySection
            name="Roma Norte"
            density="Growing districts"
            potential="Medium"
            color="pink"
            delay={1300}
          />
        </div>

        {/* Success Metrics */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 text-center">
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">📈</span>
            <span className="text-sm">Growth Tracking</span>
          </div>
          <div className="hidden md:block text-orange-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">🎯</span>
            <span className="text-sm">Goal Achievement</span>
          </div>
          <div className="hidden md:block text-orange-400">→</div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-2xl">🚀</span>
            <span className="text-sm">Scale Expansion</span>
          </div>
        </div>
      </div>

      {/* Floating data points */}
      <div className="absolute top-12 left-12 w-2 h-2 bg-orange-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-pink-400 rounded-full animate-bounce delay-700 opacity-65"></div>
      <div className="absolute bottom-12 right-12 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-75"></div>
    </div>
  );
};
