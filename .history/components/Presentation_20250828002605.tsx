
import React, { useState, useEffect, useCallback } from 'react';
import { SlideData } from '../t          import React, { useState, useEffect, useCallback } from 'react';
import { SlideData } from '../types';
import { Slide } from './Slide';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { VoiceSettingsPanel } from './VoiceSettingsPanel';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { ReplayIcon } from './icons/ReplayIcon';

interface PresentationProps {
  slides: SlideData[];
}

export const Presentation: React.FC<PresentationProps> = ({ slides }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const { 
    isSpeaking, 
    isPaused, 
    speak, 
    cancel, 
    pause, 
    resume, 
    voices, 
    voiceSettings, 
    setVoiceSettings,
    testSpeech,
    getSpeechStatus
  } = useSpeechSynthesis();
  const currentSlide = slides[currentSlideIndex];

  const handleSpeak = useCallback(() => {
    speak(currentSlide.narration);
  }, [currentSlide.narration, speak]);
  
  useEffect(() => {
    handleSpeak();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlideIndex]);

  const goToNextSlide = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };
  
  const handlePlayPause = () => {
      if (isSpeaking) {
          if(isPaused) {
              resume();
          } else {
              pause();
          }
      } else {
          handleSpeak();
      }
  };

  return (
    <div className="w-full max-w-6xl aspect-video bg-[#0B0B0D] border-2 border-solid gradient-border rounded-xl shadow-2xl shadow-purple-900/50 flex flex-col relative overflow-hidden">
      <div className="flex-grow p-8 md:p-12 lg:p-16 transition-opacity duration-500 ease-in-out">
        <Slide 
          key={currentSlide.id}
          title={currentSlide.title} 
          narration={currentSlide.narration}
          Visual={currentSlide.Visual}
          data={currentSlide.data}
        />
      </div>

      <footer className="absolute bottom-0 left-0 right-0 bg-black/30 backdrop-blur-sm p-4 flex items-center justify-between">
        <div className="text-sm text-gray-400">
          Slide {currentSlideIndex + 1} of {slides.length}
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={goToPrevSlide} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title="Previous Slide"
          >
            <ArrowLeftIcon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
          </button>
          <button 
            onClick={handlePlayPause} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title={isSpeaking && !isPaused ? "Pause" : "Play"}
          >
            {isSpeaking && !isPaused ? 
             <PauseIcon className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors" /> : 
             <PlayIcon className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors" />}
          </button>
          <button 
            onClick={handleSpeak} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group" 
            title="Replay Narration"
          >
            <ReplayIcon className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors" />
          </button>
          <button 
            onClick={() => setShowVoiceSettings(true)} 
            className="px-3 py-1 text-sm bg-purple-600/20 border border-purple-500/30 rounded-lg hover:bg-purple-600/30 transition-colors"
            title="Voice Settings"
          >
            Voice
          </button>
          <button 
            onClick={testSpeech} 
            className="px-3 py-1 text-sm bg-green-600/20 border border-green-500/30 rounded-lg hover:bg-green-600/30 transition-colors"
            title="Test Audio"
          >
            Test
          </button>
        </div>
        <div className="text-xs text-gray-500 flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-green-400 animate-pulse' : 'bg-gray-600'}`}></span>
          <span>{getSpeechStatus()}</span>
        </div>
      </footer>

      <VoiceSettingsPanel
        voices={voices}
        voiceSettings={voiceSettings}
        onSettingsChange={setVoiceSettings}
        isOpen={showVoiceSettings}
        onClose={() => setShowVoiceSettings(false)}
      />
    </div>
  );
};{ Slide } from './Slide';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { VoiceSettingsPanel } from './VoiceSettingsPanel';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { ReplayIcon } from './icons/ReplayIcon';

interface PresentationProps {
  slides: SlideData[];
}

export const Presentation: React.FC<PresentationProps> = ({ slides }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const { 
    isSpeaking, 
    isPaused, 
    speak, 
    cancel, 
    pause, 
    resume, 
    voices, 
    voiceSettings, 
    setVoiceSettings,
    testSpeech,
    getSpeechStatus
  } = useSpeechSynthesis();
  const currentSlide = slides[currentSlideIndex];

  const handleSpeak = useCallback(() => {
    speak(currentSlide.narration);
  }, [currentSlide.narration, speak]);
  
  useEffect(() => {
    handleSpeak();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlideIndex]);

  const goToNextSlide = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };
  
  const handlePlayPause = () => {
      if (isSpeaking) {
          if(isPaused) {
              resume();
          } else {
              pause();
          }
      } else {
          handleSpeak();
      }
  };


  return (
    <div className="w-full max-w-6xl aspect-video bg-[#0B0B0D] border-2 border-solid gradient-border rounded-xl shadow-2xl shadow-purple-900/50 flex flex-col relative overflow-hidden">
      <div className="flex-grow p-8 md:p-12 lg:p-16 transition-opacity duration-500 ease-in-out">
        <Slide 
          key={currentSlide.id}
          title={currentSlide.title} 
          narration={currentSlide.narration}
          Visual={currentSlide.Visual}
          data={currentSlide.data}
        />
      </div>

      <footer className="absolute bottom-0 left-0 right-0 bg-black/30 backdrop-blur-sm p-4 flex items-center justify-between">
        <div className="text-sm text-gray-400">
          Slide {currentSlideIndex + 1} of {slides.length}
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={goToPrevSlide} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title="Previous Slide"
          >
            <ArrowLeftIcon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
          </button>
          <button 
            onClick={handlePlayPause} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title={isSpeaking && !isPaused ? "Pause" : "Play"}
          >
            {isSpeaking && !isPaused ? 
             <PauseIcon className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors" /> : 
             <PlayIcon className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors" />}
          </button>
          <button 
            onClick={handleSpeak} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group" 
            title="Replay Narration"
          >
             <ReplayIcon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors"/>
          </button>
          <button 
            onClick={() => setShowVoiceSettings(true)} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title="Voice Settings"
          >
            <span className="text-gray-300 group-hover:text-white transition-colors text-lg">🎤</span>
          </button>
          <button 
            onClick={goToNextSlide} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title="Next Slide"
          >
            <ArrowRightIcon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
          </button>
        </div>
        <div className="w-32 text-right text-sm text-gray-400">{currentSlide.duration}</div>
      </footer>

      <VoiceSettingsPanel
        voices={voices}
        voiceSettings={voiceSettings}
        onSettingsChange={setVoiceSettings}
        isOpen={showVoiceSettings}
        onClose={() => setShowVoiceSettings(false)}
      />
    </div>
  );
};
