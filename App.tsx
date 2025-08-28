
import React from 'react';
import { Presentation } from './components/Presentation';
import { slidesData } from './constants/slidesData';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#0B0B0D] text-white flex flex-col items-center justify-center p-4 overflow-hidden">
      <Presentation slides={slidesData} />
    </main>
  );
};

export default App;
