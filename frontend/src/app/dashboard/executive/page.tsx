'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';

type Summary = {
  totalProjects: number;
  pendingAudits: number;
  completedAudits: number;
  tvlUsd: number | null;
  openAlertsP1?: number;
  openAlertsP2?: number;
};

export default function ExecutiveDashboardPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${apiUrl}/api/risk-dashboard`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.summary && setSummary(d.summary))
      .catch(() => setSummary({ totalProjects: 0, pendingAudits: 0, completedAudits: 0, tvlUsd: null }));
  }, []);

  if (loading || !user) return null;

  const total = summary?.totalProjects ?? 0;
  const pending = summary?.pendingAudits ?? 0;
  const completed = summary?.completedAudits ?? 0;
  const openP1 = summary?.openAlertsP1 ?? 0;
  const openP2 = summary?.openAlertsP2 ?? 0;
  const riskScore = total === 0 && openP1 === 0 && openP2 === 0
    ? 100
    : Math.max(0, 100 - pending * 10 - (total - completed - pending) * 2 - openP1 * 25 - openP2 * 10);

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">The<span className="text-[#00E5FF]">ThirdEye</span></Link>
        <div className="flex gap-4">
          <Link href="/dashboard" className="text-sm hover:text-[#00E5FF]">Dashboard</Link>
          <Link href="/dashboard/executive" className="text-sm text-[#00E5FF]">Executive</Link>
          <Link href="/dashboard/risk" className="text-sm hover:text-[#00E5FF]">Risk</Link>
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Executive view</h1>
        <p className="text-gray-400 mb-8">High-level security risk score and status.</p>

        <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-8 mb-8">
          <div className="text-5xl font-bold text-[#00E5FF] mb-2">{riskScore}</div>
          <div className="text-sm text-gray-400">Executive risk score (0–100)</div>
          <p className="text-sm text-gray-500 mt-4">Based on pending audits and project status. Higher is better.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="rounded-lg border border-white/10 bg-[#0B0F1E] p-4">
            <div className="text-2xl font-semibold">{total}</div>
            <div className="text-xs text-gray-400">Total projects</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0B0F1E] p-4">
            <div className="text-2xl font-semibold">{pending}</div>
            <div className="text-xs text-gray-400">Pending audits</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0B0F1E] p-4">
            <div className="text-2xl font-semibold">{completed}</div>
            <div className="text-xs text-gray-400">Completed</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0B0F1E] p-4">
            <div className={`text-2xl font-semibold ${openP1 + openP2 > 0 ? 'text-red-400' : ''}`}>{openP1 + openP2}</div>
            <div className="text-xs text-gray-400">Open P1/P2 alerts</div>
          </div>
        </div>
      </main>
    </div>
  );
}
