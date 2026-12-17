import React from 'react';

interface VoiceSelectorProps {
  value: string;
  onChange: (voice: string) => void;
}

const VOICES = ['Narrator Deep', 'Energetic Host', 'Calm Storyteller', 'Dramatic Cinema'];

export const VoiceSelector: React.FC<VoiceSelectorProps> = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-slate-400">Voice Profile</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
      >
        {VOICES.map((voice) => (
          <option key={voice} value={voice}>
            {voice}
          </option>
        ))}
      </select>
    </div>
  );
};
