import React, { useState, useEffect, useCallback } from 'react';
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
  console.log("Presentation component received", slides.length, "slides");
  console.log("Slides:", slides.map(s => ({ id: s.id, title: s.title })));
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const { 
    isSpeaking, 
    isPaused, 
    speak, 
    pause, 
    resume, 
    voices, 
    voiceSettings, 
    setVoiceSettings,
    testSpeech,
    getSpeechStatus,
    isSupported,
    hasUserInteracted
  } = useSpeechSynthesis();
  const currentSlide = slides[currentSlideIndex];

  const handleSpeak = useCallback(() => {
    console.log("handleSpeak called for slide:", currentSlideIndex);
    console.log("Narration text:", currentSlide?.narration?.substring(0, 100) + "...");
    const success = speak(currentSlide.narration);
    if (!success) {
      console.log("Audio failed - check console for details");
    }
  }, [currentSlide.narration, speak, currentSlideIndex]);

  // Auto-play only after user interaction and slide changes
  useEffect(() => {
    if (hasUserInteracted && currentSlideIndex >= 0 && currentSlide?.narration) {
      // Add a small delay to ensure everything is ready
      const timer = setTimeout(() => {
        console.log("Auto-playing slide:", currentSlideIndex);
        handleSpeak();
      }, 1000); // Increased delay
      return () => clearTimeout(timer);
    }
  }, [currentSlideIndex, hasUserInteracted, handleSpeak, currentSlide?.narration]);  const goToPrevSlide = () => {
    console.log("Going to previous slide from:", currentSlideIndex);
    setCurrentSlideIndex((prevIndex) => {
      const newIndex = (prevIndex - 1 + slides.length) % slides.length;
      console.log("New slide index:", newIndex);
      return newIndex;
    });
  };

  const goToNextSlide = () => {
    console.log("Going to next slide from:", currentSlideIndex);
    console.log("Current slides length:", slides.length);
    console.log("Current slide data:", slides[currentSlideIndex]);
    
    setCurrentSlideIndex((prevIndex) => {
      const newIndex = (prevIndex + 1) % slides.length;
      console.log("Calculated new slide index:", newIndex);
      console.log("New slide data:", slides[newIndex]);
      return newIndex;
    });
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

  const getStatusColor = () => {
    if (!isSupported) return 'bg-red-400';
    if (!hasUserInteracted) return 'bg-yellow-400 animate-pulse';
    if (isSpeaking) return 'bg-green-400 animate-pulse';
    return 'bg-gray-600';
  };

  const getStatusText = () => {
    if (!isSupported) return 'Audio not supported';
    if (!hasUserInteracted) return 'Click to enable audio';
    return getSpeechStatus();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          goToPrevSlide();
          break;
        case 'ArrowRight':
          event.preventDefault();
          goToNextSlide();
          break;
        case ' ':
          event.preventDefault();
          handlePlayPause();
          break;
        case 'r':
        case 'R':
          event.preventDefault();
          handleSpeak();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [goToPrevSlide, goToNextSlide, handlePlayPause, handleSpeak]);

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
            onClick={goToNextSlide}
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
            title="Next Slide"
          >
            <ArrowRightIcon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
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
          <span className={`w-2 h-2 rounded-full ${getStatusColor()}`}></span>
          <span>{getStatusText()}</span>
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
};
