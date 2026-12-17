import React from 'react';
import { Button } from '../common/Button';
import { ProgressBar } from './ProgressBar';

interface FFmpegProcessorProps {
  progress: number;
  isProcessing: boolean;
  onProcess: () => void;
}

export const FFmpegProcessor: React.FC<FFmpegProcessorProps> = ({
  progress,
  isProcessing,
  onProcess,
}) => {
  return (
    <div className="space-y-3 rounded-xl bg-slate-900 border border-slate-800 p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white">FFmpeg Video Engine</span>
        <Button size="sm" onClick={onProcess} disabled={isProcessing}>
          {isProcessing ? 'Rendering...' : 'Render Recap'}
        </Button>
      </div>
      <ProgressBar progress={progress} />
    </div>
  );
};
