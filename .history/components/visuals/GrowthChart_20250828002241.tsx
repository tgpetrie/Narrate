import React from 'react';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

interface GrowthChartProps {
  title: string;
  data: ChartData[];
  type?: 'bar' | 'line';
}

export const GrowthChart: React.FC<GrowthChartProps> = ({
  title,
  data,
  type = 'bar'
}) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-4 md:p-8">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-teal-900/20 to-cyan-900/20 rounded-3xl"></div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Title */}
        <h3 className="text-3xl font-bold text-white text-center mb-8 font-prosto">
          {title}
        </h3>

        {/* Chart Container */}
        <div className="flex items-end justify-between gap-4 h-64 mb-8">
          {data.map((item, index) => (
            <div key={item.label} className="flex flex-col items-center flex-1">
              {/* Bar */}
              <div className="relative w-full flex justify-center mb-4">
                <div
                  className={`w-16 bg-gradient-to-t from-${item.color}-600 to-${item.color}-400 rounded-t-lg transition-all duration-1000 ease-out hover:from-${item.color}-500 hover:to-${item.color}-300`}
                  style={{ height: `${(item.value / maxValue) * 200}px` }} // eslint-disable-line react/style-prop-object
                >
                  {/* Value label on bar */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                    {item.value}%
                  </div>
                </div>
              </div>

              {/* Label */}
              <div className="text-white text-sm font-medium text-center max-w-20">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-8">
          {data.map((item, index) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-4 h-4 bg-${item.color}-500 rounded-full`}></div>
              <span className="text-white text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-8 left-8 w-2 h-2 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
      <div className="absolute bottom-8 right-8 w-3 h-3 bg-teal-400 rounded-full animate-pulse opacity-70"></div>
    </div>
  );
};
