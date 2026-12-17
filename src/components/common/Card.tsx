import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl bg-slate-900/90 border border-slate-800 p-4 shadow-sm ${onClick ? 'cursor-pointer hover:border-slate-700 transition' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
