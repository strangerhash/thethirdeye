'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import { getNavForRole } from '@/lib/roles';
import type { RoleKey } from '@/lib/roles';

type AuditRequest = {
  id: string;
  projectId: string;
  firm: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

type Project = { id: string; name: string; status: string };

export default function AuditsPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const role = (user?.role || 'Developer') as RoleKey;
  const navItems = getNavForRole(role);
  const [requests, setRequests] = useState<AuditRequest[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newProjectId, setNewProjectId] = useState('');
  const [newFirm, setNewFirm] = useState('other');

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    Promise.all([
      fetch(`${api}/api/audit-requests`, { credentials: 'include' }).then((r) => (r.ok ? r.json() : { requests: [] })),
      fetch(`${api}/api/projects`, { credentials: 'include' }).then((r) => (r.ok ? r.json() : { projects: [] })),
    ])
      .then(([auditRes, projRes]) => {
        setRequests(auditRes.requests || []);
        setProjects(projRes.projects || []);
      })
      .catch(() => {})
      .finally(() => setLoadingData(false));
  }, []);

  const handleCreate = () => {
    if (!newProjectId) return;
    setCreating(true);
    const api = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${api}/api/audit-requests`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: newProjectId, firm: newFirm }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.request) setRequests((prev) => [d.request, ...prev]);
        setNewProjectId('');
        setNewFirm('other');
      })
      .finally(() => setCreating(false));
  };

  if (loading || !user) return null;

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          The<span className="text-[#00E5FF]">ThirdEye</span>
        </Link>
        <div className="flex gap-4 items-center">
          <span className="text-xs text-gray-500">{role}</span>
          <Link href="/dashboard" className="text-sm hover:text-[#00E5FF]">Dashboard</Link>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.href === '/dashboard/audits' ? 'text-sm text-[#00E5FF]' : 'text-sm hover:text-[#00E5FF]'}
            >
              {item.label}
            </Link>
          ))}
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Audit requests</h1>
        <p className="text-gray-400 mb-8">View and create audit requests for your projects.</p>

        <div className="mb-8 rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
          <h2 className="text-lg font-semibold mb-4">New audit request</h2>
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Project</label>
              <select
                value={newProjectId}
                onChange={(e) => setNewProjectId(e.target.value)}
                className="bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white min-w-[200px]"
              >
                <option value="">Select project</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Firm</label>
              <select
                value={newFirm}
                onChange={(e) => setNewFirm(e.target.value)}
                className="bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white"
              >
                <option value="other">Other</option>
                <option value="halborn">Halborn</option>
                <option value="hacken">Hacken</option>
                <option value="certik">Certik</option>
              </select>
            </div>
            <button
              onClick={handleCreate}
              disabled={!newProjectId || creating}
              className="rounded bg-[#00E5FF] text-black px-4 py-2 text-sm font-semibold disabled:opacity-50"
            >
              {creating ? 'Creating…' : 'Create request'}
            </button>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">Your requests</h2>
        {loadingData ? (
          <p className="text-gray-400">Loading...</p>
        ) : requests.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-8 text-center text-gray-400">
            No audit requests yet. Create one above or from a project.
          </div>
        ) : (
          <ul className="space-y-3">
            {requests.map((r) => (
              <li key={r.id} className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-[#0B0F1E]">
                <div>
                  <span className="font-mono text-sm text-gray-500">{r.id.slice(0, 8)}</span>
                  <span className="ml-3">Project: {projects.find((p) => p.id === r.projectId)?.name ?? r.projectId}</span>
                  <span className="ml-3 text-gray-400">{r.firm}</span>
                </div>
                <span className="text-sm text-gray-400">{r.status}</span>
                <span className="text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
