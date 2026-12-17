import React, { useState } from 'react';
import { MobileLayout } from '../../components/layout/MobileLayout';
import { Button } from '../../components/common/Button';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <MobileLayout title="Create Account" showNav={false}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm text-white"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm text-white"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm text-white"
        />
        <Button type="submit" className="w-full">
          Register
        </Button>
      </form>
    </MobileLayout>
  );
};
