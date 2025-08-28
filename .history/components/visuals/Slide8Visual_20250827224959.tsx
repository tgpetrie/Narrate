
import React from 'react';

const SupportFeature: React.FC<{
  icon: string;
  title: string;
  description: string;
  color: string;
  position: string;
  delay: number;
}> = ({ icon, title, description, color, position, delay }) => (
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

const DeviceCard: React.FC<{ type: string; features: string[]; color: string; delay: number }> = ({ type, features, color, delay }) => {
  const getDeviceIcon = (color: string) => {
    switch (color) {
      case 'purple': return '📱';
      case 'orange': return '💻';
      default: return '📱';
    }
  };

  return (
    <div className={`p-4 rounded-2xl bg-gradient-to-br from-${color}-900/30 to-${color}-800/20 border border-${color}-500/30 animation-delay-${delay}`}>
      <div className="text-center mb-3">
        <div className={`text-3xl mb-2`}>{getDeviceIcon(color)}</div>
        <h3 className="font-bold text-white text-sm">{type}</h3>
      </div>
      <div className="space-y-1">
        {features.map((feature, index) => (
          <div key={feature} className="flex items-center gap-2">
            <span className={`text-xs text-${color}-400`}>•</span>
            <span className="text-xs text-gray-300">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide8Visual: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 via-purple-900/20 to-orange-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">More Than a Wallet</h2>
          <p className="text-gray-400">A comprehensive partner for business growth</p>
        </div>

        {/* Central BHABIT App */}
        <div className="relative flex justify-center mb-12">
          <div className="relative">
            <div className="w-48 h-80 rounded-3xl bg-gradient-to-br from-purple-600 via-orange-500 to-pink-500 flex flex-col items-center justify-center shadow-2xl">
              <div className="w-40 h-72 rounded-2xl bg-black/80 flex flex-col items-center p-4">
                <div className="text-lg font-bold text-white mb-2">BHABIT POS</div>
                <div className="text-xs text-gray-300 mb-4">Point of Sale System</div>

                {/* App Features */}
                <div className="space-y-2 w-full">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-300">Today's Sales</span>
                    <span className="text-green-400 font-bold">$1,250.75</span>
                  </div>
                  <div className="w-full bg-green-500/20 rounded-full h-2">
                    <div className="bg-green-500 h-full rounded-full w-3/4"></div>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-300">Transactions</span>
                    <span className="text-blue-400 font-bold">47</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-300">Avg. Ticket</span>
                    <span className="text-purple-400 font-bold">$26.60</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-3xl border-2 border-purple-500/30 animate-ping"></div>
            <div className="absolute inset-1 rounded-3xl border border-orange-500/20 animate-ping animation-delay-500"></div>
          </div>
        </div>

        {/* Support Features */}
        <SupportFeature
          icon="🧾"
          title="Professional Receipts"
          description="Generate detailed receipts and daily summaries automatically"
          color="pink"
          position="top-4 left-4 md:top-8 md:left-8"
          delay={300}
        />

        <SupportFeature
          icon="📶"
          title="Offline Tolerant"
          description="Works reliably even with poor network connections"
          color="orange"
          position="top-4 right-4 md:top-8 md:right-8"
          delay={500}
        />

        <SupportFeature
          icon="💬"
          title="Localized Support"
          description="Help available in Mexican Spanish through preferred channels"
          color="purple"
          position="bottom-4 left-4 md:bottom-8 md:left-8"
          delay={700}
        />

        <SupportFeature
          icon="🎯"
          title="Cash-Out Options"
          description="Flexible withdrawal at thousands of retail locations"
          color="cyan"
          position="bottom-4 right-4 md:bottom-8 md:right-8"
          delay={900}
        />

        {/* Device Compatibility */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <DeviceCard
            type="Mobile App"
            features={["QR Payments", "Real-time sync", "Low-data mode"]}
            color="purple"
            delay={1100}
          />
          <DeviceCard
            type="Web Portal"
            features={["Business analytics", "Inventory tracking", "Multi-location"]}
            color="orange"
            delay={1200}
          />
          <DeviceCard
            type="WhatsApp"
            features={["Customer support", "Payment reminders", "Order notifications"]}
            color="pink"
            delay={1300}
          />
        </div>
      </div>

      {/* Floating data points */}
      <div className="absolute top-12 left-12 w-2 h-2 bg-pink-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-700 opacity-65"></div>
      <div className="absolute bottom-12 right-12 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-75"></div>
    </div>
  );
};
