import React from 'react';

interface Segment {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
}

interface TimelineProps {
  segments: Segment[];
}

export const Timeline: React.FC<TimelineProps> = ({ segments }) => {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-slate-400">Clip Timeline</p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {segments.length === 0 ? (
          <div className="text-xs text-slate-500 py-2">No timeline clips added</div>
        ) : (
          segments.map((seg) => (
            <div key={seg.id} className="shrink-0 rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-xs">
              <div className="font-medium text-white">{seg.label}</div>
              <div className="text-slate-400">
                {seg.startSec}s – {seg.endSec}s
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
