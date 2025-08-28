
import React from 'react';

interface SlideProps {
  title: string;
  narration: string;
  Visual: React.FC<any>;
  data?: any;
}

export const Slide: React.FC<SlideProps> = ({ title, Visual, data }) => {
  console.log("Rendering slide with title:", title);
  console.log("Visual component:", Visual);
  console.log("Data:", data);
  
  try {
    return (
      <div className="w-full h-full flex flex-col animate-fade-in">
          <div className="h-full flex-grow flex items-center justify-center">
              <Visual data={data} />
          </div>
      </div>
    );
  } catch (error) {
    console.error("Error rendering slide:", title, error);
    return (
      <div className="w-full h-full flex flex-col animate-fade-in">
        <div className="h-full flex-grow flex items-center justify-center">
          <div className="text-center text-red-400">
            <h2 className="text-2xl font-bold mb-4">Error Loading Slide</h2>
            <p className="text-lg">{title}</p>
            <p className="text-sm mt-2">Check console for details</p>
          </div>
        </div>
      </div>
    );
  }
};