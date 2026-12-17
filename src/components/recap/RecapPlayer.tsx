import React from 'react';

interface RecapPlayerProps {
  videoUrl?: string;
  title?: string;
}

export const RecapPlayer: React.FC<RecapPlayerProps> = ({ videoUrl, title = 'Recap Preview' }) => {
  return (
    <div className="rounded-xl overflow-hidden bg-black border border-slate-800 aspect-video flex items-center justify-center">
      {videoUrl ? (
        <video src={videoUrl} controls className="w-full h-full object-contain" />
      ) : (
        <p className="text-sm text-slate-500">{title} — No video rendered yet</p>
      )}
    </div>
  );
};
