
import React from 'react';

interface SlideProps {
  title: string;
  narration: string;
  Visual: React.FC<any>;
  data?: any;
}

export const Slide: React.FC<SlideProps> = ({ title, Visual, data }) => {
  return (
    <div className="w-full h-full flex flex-col animate-fade-in">
        <div className="h-full flex-grow flex items-center justify-center">
            <Visual data={data} />
        </div>
    </div>
  );
};