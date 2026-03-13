'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import { getNavForRole } from '@/lib/roles';
import type { RoleKey } from '@/lib/roles';

type Alert = {
  id: string;
  severity: string;
  status: string;
  source: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
};

type Playbook = { id: string; name: string; description: string; severityLevels: string[]; steps: string[] };

export default function AlertsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#05070F] flex items-center justify-center text-gray-400">Loading...</div>}>
      <AlertsContent />
    </Suspense>
  );
}

function AlertsContent() {
  const { user, loading } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = (user?.role || 'Developer') as RoleKey;
  const navItems = getNavForRole(role);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [playbooks, setPlaybooks] = useState<Playbook[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    setFilterSeverity(searchParams.get('severity') || '');
    setFilterStatus(searchParams.get('status') || '');
  }, [searchParams]);
  const [newTitle, setNewTitle] = useState('');
  const [newSeverity, setNewSeverity] = useState<'P1' | 'P2' | 'P3' | 'P4'>('P3');
  const [newDescription, setNewDescription] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  const api = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

  useEffect(() => {
    const params = new URLSearchParams();
    if (filterSeverity) params.set('severity', filterSeverity);
    if (filterStatus) params.set('status', filterStatus);
    fetch(`${api}/api/alerts?${params}`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { alerts: [] }))
      .then((d) => setAlerts(d.alerts || []))
      .catch(() => setAlerts([]));
  }, [filterSeverity, filterStatus]);

  useEffect(() => {
    fetch(`${api}/api/playbooks`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { playbooks: [] }))
      .then((d) => setPlaybooks(d.playbooks || []))
      .catch(() => setPlaybooks([]))
      .finally(() => setLoadingData(false));
  }, []);

  const handleCreate = () => {
    if (!newTitle.trim()) return;
    setCreating(true);
    fetch(`${api}/api/alerts`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        severity: newSeverity,
        title: newTitle.trim(),
        description: newDescription.trim() || undefined,
        source: 'manual',
      }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.alert) {
          setAlerts((prev) => [d.alert, ...prev]);
          setNewTitle('');
          setNewDescription('');
        }
      })
      .finally(() => setCreating(false));
  };

  const handleStatusChange = (id: string, status: string) => {
    setUpdatingId(id);
    fetch(`${api}/api/alerts/${id}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.alert) setAlerts((prev) => prev.map((a) => (a.id === id ? d.alert : a)));
      })
      .finally(() => setUpdatingId(null));
  };

  if (loading || !user) return null;

  const canCreate = ['Super Admin', 'Organization Admin', 'Security Lead', 'Security Analyst'].includes(role);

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
              className={item.href === '/dashboard/alerts' ? 'text-sm text-[#00E5FF]' : 'text-sm hover:text-[#00E5FF]'}
            >
              {item.label}
            </Link>
          ))}
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Alerts & incidents</h1>
        <p className="text-gray-400 mb-8">P1–P4 alert classification. Defender webhooks create alerts automatically. See docs/INCIDENT_RESPONSE_RUNBOOK.md.</p>

        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <span className="text-sm text-gray-400">Filter:</span>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="bg-[#0B0F1E] border border-white/20 rounded px-3 py-2 text-white text-sm"
          >
            <option value="">All severities</option>
            <option value="P1">P1 Critical</option>
            <option value="P2">P2 High</option>
            <option value="P3">P3 Medium</option>
            <option value="P4">P4 Low</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#0B0F1E] border border-white/20 rounded px-3 py-2 text-white text-sm"
          >
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="mitigating">Mitigating</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {canCreate && (
          <div className="mb-8 rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
            <h2 className="text-lg font-semibold mb-4">Create manual alert</h2>
            <div className="flex flex-wrap gap-4 items-end">
              <div className="min-w-[200px]">
                <label className="block text-sm text-gray-400 mb-1">Title</label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Alert title"
                  className="w-full bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Severity</label>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as 'P1' | 'P2' | 'P3' | 'P4')}
                  className="bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white"
                >
                  <option value="P1">P1 Critical</option>
                  <option value="P2">P2 High</option>
                  <option value="P3">P3 Medium</option>
                  <option value="P4">P4 Low</option>
                </select>
              </div>
              <button
                onClick={handleCreate}
                disabled={!newTitle.trim() || creating}
                className="rounded bg-[#00E5FF] text-black px-4 py-2 text-sm font-semibold disabled:opacity-50"
              >
                {creating ? 'Creating…' : 'Create alert'}
              </button>
            </div>
            <input
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Description (optional)"
              className="mt-3 w-full max-w-md bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white text-sm"
            />
          </div>
        )}

        <h2 className="text-xl font-semibold mb-4">Alerts</h2>
        {alerts.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-8 text-center text-gray-400">
            No alerts. Defender webhooks will create alerts here; you can also create manual alerts above.
          </div>
        ) : (
          <ul className="space-y-3">
            {alerts.map((a) => (
              <li key={a.id} className="p-4 rounded-xl border border-white/10 bg-[#0B0F1E]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className={`font-mono text-xs px-2 py-0.5 rounded ${a.severity === 'P1' ? 'bg-red-500/30' : a.severity === 'P2' ? 'bg-orange-500/30' : a.severity === 'P3' ? 'bg-yellow-500/20' : 'bg-gray-500/20'}`}>{a.severity}</span>
                    <span className="ml-2 text-gray-400 text-sm">{a.source}</span>
                    <span className="ml-2 text-sm">{a.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={a.status}
                      onChange={(e) => handleStatusChange(a.id, e.target.value)}
                      disabled={updatingId === a.id}
                      className="bg-[#05070F] border border-white/20 rounded px-2 py-1 text-white text-sm"
                    >
                      <option value="open">Open</option>
                      <option value="acknowledged">Acknowledged</option>
                      <option value="mitigating">Mitigating</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>
                {a.description && <p className="mt-2 text-sm text-gray-500">{a.description}</p>}
                <p className="mt-1 text-xs text-gray-600">Created {new Date(a.createdAt).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}

        {playbooks.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold mb-4">Playbooks</h2>
            <p className="text-sm text-gray-400 mb-4">Incident response playbooks by severity. See docs/INCIDENT_RESPONSE_RUNBOOK.md.</p>
            <ul className="space-y-3">
              {playbooks.map((pb) => (
                <li key={pb.id} className="p-4 rounded-xl border border-white/10 bg-[#0B0F1E]">
                  <div className="font-medium">{pb.name}</div>
                  <p className="text-sm text-gray-400 mt-1">{pb.description}</p>
                  <p className="text-xs text-gray-500 mt-2">Severity: {pb.severityLevels.join(', ')}</p>
                  <ul className="mt-2 text-sm text-gray-300 list-disc list-inside space-y-1">
                    {pb.steps.slice(0, 3).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
