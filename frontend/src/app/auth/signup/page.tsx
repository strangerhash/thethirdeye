'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Developer');
  const [roles, setRoles] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${backendUrl}/api/auth/roles`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.roles && setRoles(d.roles))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      const res = await fetch(`${backendUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, role: role || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-[#05070F] flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#0B0F1E] p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Account created</h1>
          <p className="text-gray-400 mb-6">You are logged in. Go to the dashboard or sign in again later.</p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard" className="text-[#00E5FF] hover:underline">Go to dashboard</Link>
            <Link href="/auth/signin" className="text-gray-400 hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070F] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#0B0F1E] p-8">
        <h1 className="text-2xl font-bold mb-2">Create account</h1>
        <p className="text-gray-400 text-sm mb-6">TheThirdEye Security Platform</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 focus:border-[#00E5FF] outline-none"
          />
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
            required
            minLength={8}
          />
          {roles.length > 0 && (
            <div>
              <label className="block text-sm text-gray-400 mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 focus:border-[#00E5FF] outline-none text-white"
              >
                {roles.map((r) => (
                  <option key={r} value={r} className="bg-[#0B0F1E]">{r}</option>
                ))}
              </select>
            </div>
          )}
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" className="w-full py-3 rounded-lg bg-[#00E5FF] text-black font-semibold hover:opacity-90">
            Sign up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account? <Link href="/auth/signin" className="text-[#00E5FF] hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
