import React from 'react';

interface ProgressBarProps {
  progress: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const clamped = Math.max(0, Math.min(100, progress));
  return (
    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
      <div
        className="h-full bg-indigo-500 transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};
