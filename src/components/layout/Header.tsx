import React from 'react';

interface HeaderProps {
  title: string;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, rightAction }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-slate-950/90 backdrop-blur border-b border-slate-900 px-4 py-3">
      <h1 className="text-lg font-bold tracking-tight text-white">{title}</h1>
      {rightAction && <div>{rightAction}</div>}
    </header>
  );
};
