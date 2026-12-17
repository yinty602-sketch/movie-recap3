import React from 'react';
import { MobileLayout } from '../components/layout/MobileLayout';
import { RecapCard } from '../components/recap/RecapCard';
import { useRecaps } from '../hooks/useRecaps';

export const MyRecaps: React.FC = () => {
  const { recaps } = useRecaps();

  return (
    <MobileLayout title="My Recaps">
      <div className="space-y-3">
        {recaps.length === 0 ? (
          <p className="text-sm text-slate-400">No recaps created yet.</p>
        ) : (
          recaps.map((recap) => <RecapCard key={recap.id} recap={recap} />)
        )}
      </div>
    </MobileLayout>
  );
};
export default MyRecaps;
