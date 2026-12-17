import React from 'react';
import { BottomNav } from './BottomNav';
import { Header } from './Header';

interface Props {
  children: React.ReactNode;
  title?: string;
  showNav?: boolean;
}

export function MobileLayout({ children, title, showNav = true }: Props) {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      {/* Mobile frame */}
      <div className="w-full max-w-[430px] min-h-screen bg-[#0A0A0A] relative overflow-hidden">
        {title && <Header title={title} />}
        {/* Content area with bottom nav spacing */}
        <main className={`${showNav ? 'pb-20' : 'pb-6'} overflow-y-auto h-screen`}>
          {children}
        </main>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
