import React from 'react';
import { MobileLayout } from '../components/layout/MobileLayout';
import { Card } from '../components/common/Card';
import { useAuth } from '../hooks/useAuth';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <MobileLayout title="Profile">
      <Card className="space-y-2">
        <h2 className="text-base font-semibold text-white">{user?.name ?? 'Guest Creator'}</h2>
        <p className="text-xs text-slate-400">{user?.email ?? 'Not signed in'}</p>
      </Card>
    </MobileLayout>
  );
};
export default Profile;
