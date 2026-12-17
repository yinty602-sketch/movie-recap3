import React from 'react';

interface ToastProps {
  message: string | null;
  type?: 'info' | 'success' | 'error';
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info' }) => {
  if (!message) return null;
  const colors = {
    info: 'bg-slate-800 border-slate-700 text-slate-100',
    success: 'bg-emerald-950 border-emerald-700 text-emerald-200',
    error: 'bg-rose-950 border-rose-700 text-rose-200',
  };

  return (
    <div className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-full border px-4 py-2 text-sm shadow-lg ${colors[type]}`}>
      {message}
    </div>
  );
};
