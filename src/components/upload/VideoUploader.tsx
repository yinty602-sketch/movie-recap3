import React from 'react';

interface VideoUploaderProps {
  onFileSelect: (file: File) => void;
}

export const VideoUploader: React.FC<VideoUploaderProps> = ({ onFileSelect }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-900/60 p-6 text-center cursor-pointer hover:border-indigo-500 transition">
      <span className="text-sm font-medium text-white">Select Movie Clip or Video</span>
      <span className="text-xs text-slate-400 mt-1">MP4, MOV, MKV, or WebM</span>
      <input type="file" accept="video/*" onChange={handleChange} className="hidden" />
    </label>
  );
};
