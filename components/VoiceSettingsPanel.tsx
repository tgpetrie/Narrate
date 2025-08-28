import React from 'react';
import { VoiceSettings } from '../hooks/useSpeechSynthesis';

interface VoiceSettingsPanelProps {
  voices: SpeechSynthesisVoice[];
  voiceSettings: VoiceSettings;
  onSettingsChange: (settings: VoiceSettings) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceSettingsPanel: React.FC<VoiceSettingsPanelProps> = ({
  voices,
  voiceSettings,
  onSettingsChange,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const englishVoices = voices.filter(voice => voice.lang.startsWith('en'));

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] border border-purple-500/30 rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">Voice Settings</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Voice Selection */}
          <div>
            <label htmlFor="voice-select" className="block text-sm font-medium text-gray-300 mb-2">
              Voice
            </label>
            <select
              id="voice-select"
              value={voiceSettings.voice?.name || ''}
              onChange={(e) => {
                const selectedVoice = voices.find(v => v.name === e.target.value);
                onSettingsChange({ ...voiceSettings, voice: selectedVoice });
              }}
              className="w-full bg-[#2a2a2a] border border-purple-500/30 rounded-lg px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
            >
              <option value="">Default Voice</option>
              {englishVoices.map((voice) => (
                <option key={voice.name} value={voice.name}>
                  {voice.name} ({voice.lang})
                </option>
              ))}
            </select>
          </div>

          {/* Speech Rate */}
          <div>
            <label htmlFor="rate-slider" className="block text-sm font-medium text-gray-300 mb-2">
              Speed: {voiceSettings.rate.toFixed(1)}x
            </label>
            <input
              id="rate-slider"
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={voiceSettings.rate}
              onChange={(e) => onSettingsChange({ ...voiceSettings, rate: parseFloat(e.target.value) })}
              className="w-full h-2 bg-[#2a2a2a] rounded-lg appearance-none cursor-pointer slider"
              aria-label={`Speech rate: ${voiceSettings.rate.toFixed(1)}x`}
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Slow</span>
              <span>Fast</span>
            </div>
          </div>

          {/* Pitch */}
          <div>
            <label htmlFor="pitch-slider" className="block text-sm font-medium text-gray-300 mb-2">
              Pitch: {voiceSettings.pitch.toFixed(1)}
            </label>
            <input
              id="pitch-slider"
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={voiceSettings.pitch}
              onChange={(e) => onSettingsChange({ ...voiceSettings, pitch: parseFloat(e.target.value) })}
              className="w-full h-2 bg-[#2a2a2a] rounded-lg appearance-none cursor-pointer slider"
              aria-label={`Speech pitch: ${voiceSettings.pitch.toFixed(1)}`}
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          {/* Volume */}
          <div>
            <label htmlFor="volume-slider" className="block text-sm font-medium text-gray-300 mb-2">
              Volume: {Math.round(voiceSettings.volume * 100)}%
            </label>
            <input
              id="volume-slider"
              type="range"
              min="0.1"
              max="1.0"
              step="0.1"
              value={voiceSettings.volume}
              onChange={(e) => onSettingsChange({ ...voiceSettings, volume: parseFloat(e.target.value) })}
              className="w-full h-2 bg-[#2a2a2a] rounded-lg appearance-none cursor-pointer slider"
              aria-label={`Speech volume: ${Math.round(voiceSettings.volume * 100)}%`}
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Quiet</span>
              <span>Loud</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
