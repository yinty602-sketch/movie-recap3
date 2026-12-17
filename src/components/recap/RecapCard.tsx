import React from 'react';
import { Recap } from '../../types/recap.types';
import { Card } from '../common/Card';

interface RecapCardProps {
  recap: Recap;
  onPlay?: (recap: Recap) => void;
}

export const RecapCard: React.FC<RecapCardProps> = ({ recap, onPlay }) => {
  return (
    <Card onClick={() => onPlay?.(recap)} className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">{recap.title}</h3>
        <span className="text-xs px-2 py-0.5 rounded bg-indigo-950 text-indigo-300">{recap.voice}</span>
      </div>
      <p className="text-xs text-slate-400 line-clamp-2">{recap.script}</p>
    </Card>
  );
};
