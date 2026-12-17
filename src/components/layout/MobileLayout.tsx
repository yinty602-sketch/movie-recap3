import React from 'react';
import { BottomNav } from './BottomNav';

interface Props {
  children: React.ReactNode;
}

export function MobileLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      {/* Mobile frame */}
      <div className="w-full max-w-[430px] min-h-screen bg-[#0A0A0A] relative overflow-hidden">
        {/* Content area with bottom nav spacing */}
        <main className="pb-20 overflow-y-auto h-screen">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}