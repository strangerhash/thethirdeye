'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import { getNavForRole } from '@/lib/roles';
import type { RoleKey } from '@/lib/roles';

type AuditEntry = {
  id: string;
  timestamp: string;
  action: string;
  userId?: string;
  email?: string;
  details?: Record<string, unknown>;
};

export default function AuditLogPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const role = (user?.role || 'Developer') as RoleKey;
  const navItems = getNavForRole(role);
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${api}/api/audit-log?limit=100`, { credentials: 'include' })
      .then((r) => {
        if (!r.ok) throw new Error(r.status === 403 ? 'Forbidden' : 'Failed to load');
        return r.json();
      })
      .then((d) => setEntries(d.entries || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoadingData(false));
  }, []);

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
              className={item.href === '/dashboard/audit-log' ? 'text-sm text-[#00E5FF]' : 'text-sm hover:text-[#00E5FF]'}
            >
              {item.label}
            </Link>
          ))}
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Audit log</h1>
        <p className="text-gray-400 mb-8">Authentication, project creation, and audit request actions (Super Admin / Organization Admin only).</p>

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {loadingData ? (
          <p className="text-gray-400">Loading...</p>
        ) : entries.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-8 text-center text-gray-400">
            No audit log entries yet. Actions (login, register, project create, audit request create) will appear here.
          </div>
        ) : (
          <ul className="space-y-2">
            {entries.map((e) => (
              <li key={e.id} className="flex flex-wrap items-baseline gap-2 p-3 rounded-lg border border-white/10 bg-[#0B0F1E] text-sm">
                <span className="text-gray-500 font-mono">{new Date(e.timestamp).toISOString()}</span>
                <span className="text-[#00E5FF]">{e.action}</span>
                {e.userId && <span className="text-gray-400">user: {e.userId.slice(0, 8)}…</span>}
                {e.email && <span className="text-gray-400">{e.email}</span>}
                {e.details && Object.keys(e.details).length > 0 && (
                  <span className="text-gray-500">{JSON.stringify(e.details)}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
