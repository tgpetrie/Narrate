import { useState, useEffect, useCallback } from 'react';

export interface VoiceSettings {
  voice?: SpeechSynthesisVoice;
  rate: number;
  pitch: number;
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
  
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

  useEffect(() => {
    if (!synth) return;
    const handleVoicesChanged = () => {
      setVoices(synth.getVoices());
    };
    // Voices are loaded asynchronously.
    synth.addEventListener('voiceschanged', handleVoicesChanged);
    handleVoicesChanged(); // In case they are already loaded.
    return () => {
      synth.removeEventListener('voiceschanged', handleVoicesChanged);
    };
  }, [synth]);

  const speak = useCallback((text: string, customSettings?: Partial<VoiceSettings>) => {
    if (!synth) return;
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
    }

    // Apply voice settings
    utterance.rate = settings.rate;
    utterance.pitch = settings.pitch;
    utterance.volume = settings.volume;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = (e) => {
      console.error("SpeechSynthesis Error:", e);
      setIsSpeaking(false);
      setIsPaused(false);
    };
    synth.speak(utterance);
  }, [synth, voices, voiceSettings]);
      console.error("SpeechSynthesis Error:", e);
      setIsSpeaking(false);
      setIsPaused(false);
    };
    synth.speak(utterance);
  }, [synth, voices]);

  const cancel = useCallback(() => {
    if(synth) {
      synth.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, [synth]);

  const pause = useCallback(() => {
    if (synth && synth.speaking) {
        synth.pause();
        setIsPaused(true);
    }
  }, [synth]);

  const resume = useCallback(() => {
    if (synth && synth.paused) {
        synth.resume();
        setIsPaused(false);
    }
  }, [synth]);


  useEffect(() => {
    return () => {
      // Cleanup: cancel any speech when the component unmounts
      if(synth) {
        synth.cancel();
      }
    };
  }, [synth]);

  return { isSpeaking, isPaused, speak, cancel, pause, resume };
};
