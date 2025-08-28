import { useState, useEffect, useCallback } from 'react';

export interface VoiceSettings {
  voice?: SpeechSynthesisVoice;
  rate: number;
  pitch  const testSpeech = useCallback(() => {
    const success = speak("Hello! This is a test of the BHABIT audio presentation system. If you can hear this, the audio is working correctly.");
    if (!success) {
      console.log("Test speech failed - check console for details");
    }
    return success;
  }, [speak]);

  const getSpeechStatus = useCallback(() => {
    if (!synth) return "Speech synthesis not supported";
    if (voices.length === 0) return "Loading voices...";
    if (!hasUserInteracted) return "Waiting for user interaction";
    return `Ready with ${voices.length} voices available`;
  }, [synth, voices, hasUserInteracted]);
  volume: number;
}

export const useSpeechSynthesis = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>({
    rate: 0.9,
    pitch: 1.0,
    volume: 0.8
  });
  const [isSupported, setIsSupported] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

  useEffect(() => {
    setIsSupported(!!synth);
    if (!synth) {
      console.warn("SpeechSynthesis not supported in this browser");
      return;
    }

    const handleVoicesChanged = () => {
      const availableVoices = synth.getVoices();
      setVoices(availableVoices);
      console.log(`Loaded ${availableVoices.length} voices:`, availableVoices.map(v => v.name));
    };

    // Voices are loaded asynchronously
    synth.addEventListener('voiceschanged', handleVoicesChanged);
    handleVoicesChanged(); // In case they are already loaded

    // Listen for user interaction to enable audio
    const handleUserInteraction = () => {
      setHasUserInteracted(true);
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);

    return () => {
      synth.removeEventListener('voiceschanged', handleVoicesChanged);
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };
  }, [synth]);

  const speak = useCallback((text: string, customSettings?: Partial<VoiceSettings>) => {
    if (!synth) {
      console.warn("SpeechSynthesis not supported in this browser");
      return false;
    }

    if (!hasUserInteracted) {
      console.warn("Audio blocked: User must interact with page first (click or press key)");
      return false;
    }

    if (!text || text.trim() === '') {
      console.warn("No text provided for speech synthesis");
      return false;
    }

    if (synth.speaking) {
      synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);

    const settings = { ...voiceSettings, ...customSettings };

    // Enhanced voice selection with multiple options
    const preferredVoice =
        settings.voice ||
        voices.find(v => v.name === 'Microsoft Zira Desktop - English (United States)') ||
        voices.find(v => v.name === 'Google UK English Female') ||
        voices.find(v => v.name === 'Google US English') ||
        voices.find(v => v.lang === 'en-US' && v.name.includes('Samantha')) ||
        voices.find(v => v.lang === 'en-US' && !v.localService) || // Prefer cloud-based voices
        voices.find(v => v.lang === 'en-US');

    if (preferredVoice) {
      utterance.voice = preferredVoice;
      console.log("Using voice:", preferredVoice.name);
    } else {
      console.warn("No suitable voice found, using default");
    }

    // Apply voice settings
    utterance.rate = settings.rate;
    utterance.pitch = settings.pitch;
    utterance.volume = settings.volume;

    utterance.onstart = () => {
      console.log("Speech started");
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      console.log("Speech ended");
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = (e) => {
      console.error("SpeechSynthesis Error:", e);
      setIsSpeaking(false);
      setIsPaused(false);
    };

    console.log("Speaking text:", text.substring(0, 100) + "...");
    synth.speak(utterance);
    return true;
  }, [synth, voices, voiceSettings, hasUserInteracted]);

  const cancel = useCallback(() => {
    if(synth) {
      synth.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, [synth]);

  const pause = useCallback(() => {
    if (synth?.speaking) {
        synth.pause();
        setIsPaused(true);
    }
  }, [synth]);

  const resume = useCallback(() => {
    if (synth?.paused) {
        synth.resume();
        setIsPaused(false);
    }
  }, [synth]);


  const testSpeech = useCallback(() => {
    speak("Hello! This is a test of the BHABIT audio presentation system. If you can hear this, the audio is working correctly.");
  }, [speak]);

  const getSpeechStatus = useCallback(() => {
    if (!synth) return "Speech synthesis not supported in this browser";
    if (voices.length === 0) return "Loading voices...";
    return `Ready with ${voices.length} voices available`;
  }, [synth, voices]);

  return { 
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
    getSpeechStatus,
    isSupported,
    hasUserInteracted
  };
};
