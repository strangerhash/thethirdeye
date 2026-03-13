'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import Link from 'next/link';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    try {
      const loginRes = await fetch(`${apiUrl}/api/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!loginRes.ok) {
        const data = await loginRes.json().catch(() => ({}));
        setError(data.message || 'Invalid email or password');
        return;
      }
      window.location.href = '/dashboard';
    } catch {
      setError('Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#05070F] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#0B0F1E] p-8">
        <h1 className="text-2xl font-bold mb-2">Sign in</h1>
        <p className="text-gray-400 text-sm mb-6">TheThirdEye Security Platform</p>

        <button
          type="button"
          onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
          className="w-full py-3 rounded-lg border border-white/20 hover:bg-white/5 mb-4"
        >
          Continue with Google
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
          <span className="relative flex justify-center text-sm text-gray-500">or</span>
        </div>

        <form onSubmit={handleCredentials} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 focus:border-[#00E5FF] outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 focus:border-[#00E5FF] outline-none"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <p className="text-xs text-gray-500">Sign in with the email and password you used to register.</p>
          <button type="submit" className="w-full py-3 rounded-lg bg-[#00E5FF] text-black font-semibold hover:opacity-90">
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          No account? <Link href="/auth/signup" className="text-[#00E5FF] hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
