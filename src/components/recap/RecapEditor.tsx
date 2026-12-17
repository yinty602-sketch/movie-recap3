import React from 'react';

interface RecapEditorProps {
  script: string;
  onChange: (value: string) => void;
}

export const RecapEditor: React.FC<RecapEditorProps> = ({ script, onChange }) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-slate-400">Narration Script</label>
      <textarea
        rows={6}
        value={script}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write or paste your movie recap narration..."
        className="w-full rounded-xl bg-slate-900 border border-slate-800 p-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
      />
    </div>
  );
};
