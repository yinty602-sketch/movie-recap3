import React from 'react';
import { MobileLayout } from '../components/layout/MobileLayout';
import { Card } from '../components/common/Card';

export const Settings: React.FC = () => {
  return (
    <MobileLayout title="Settings">
      <Card className="space-y-2">
        <h2 className="text-base font-semibold text-white">App Preferences</h2>
        <p className="text-xs text-slate-400">Configure API endpoints, storage, and playback options.</p>
      </Card>
    </MobileLayout>
  );
};
