'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useUser } from '@/hooks/useUser';

export default function NewProjectPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      const res = await fetch(`${backendUrl}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name, sourceCode: code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create project');
      router.push(`/projects/${data.project?.id || data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed');
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  if (loading) return <div className="min-h-screen bg-[#05070F] flex items-center justify-center text-gray-400">Loading...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/projects" className="font-bold text-xl">The<span className="text-[#00E5FF]">ThirdEye</span></Link>
        <Link href="/projects" className="text-sm text-gray-400 hover:underline">← Back to projects</Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">New project</h1>
        <p className="text-gray-400 mb-8">Upload contract code to request a security audit</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Project name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. MyDeFi Protocol"
              className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 focus:border-[#00E5FF] outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Contract source (Solidity)</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your Solidity code here..."
              rows={16}
              className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 focus:border-[#00E5FF] outline-none font-mono text-sm"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#00E5FF] text-black px-6 py-3 font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? 'Creating...' : 'Create project & request audit'}
            </button>
            <Link href="/projects" className="rounded-lg border border-white/20 px-6 py-3 hover:bg-white/5">Cancel</Link>
          </div>
        </form>
      </main>
    </div>
  );
}
