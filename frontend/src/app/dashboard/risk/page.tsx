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
  openAlertsP3?: number;
  openAlertsP4?: number;
};

export default function RiskDashboardPage() {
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
      .then((d) => {
        const s = d?.summary;
        setSummary(s ? {
          totalProjects: s.totalProjects ?? 0,
          pendingAudits: s.pendingAudits ?? 0,
          completedAudits: s.completedAudits ?? 0,
          tvlUsd: s.tvlUsd ?? null,
          openAlertsP1: s.openAlertsP1 ?? 0,
          openAlertsP2: s.openAlertsP2 ?? 0,
          openAlertsP3: s.openAlertsP3 ?? 0,
          openAlertsP4: s.openAlertsP4 ?? 0,
        } : { totalProjects: 0, pendingAudits: 0, completedAudits: 0, tvlUsd: null, openAlertsP1: 0, openAlertsP2: 0, openAlertsP3: 0, openAlertsP4: 0 });
      })
      .catch(() => setSummary({ totalProjects: 0, pendingAudits: 0, completedAudits: 0, tvlUsd: null, openAlertsP1: 0, openAlertsP2: 0, openAlertsP3: 0, openAlertsP4: 0 }));
  }, []);

  if (loading || !user) return null;

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">The<span className="text-[#00E5FF]">ThirdEye</span></Link>
        <div className="flex gap-4">
          <Link href="/dashboard" className="text-sm hover:text-[#00E5FF]">Dashboard</Link>
          <Link href="/dashboard/risk" className="text-sm text-[#00E5FF]">Risk</Link>
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Risk Dashboard MVP</h1>
        <p className="text-gray-400 mb-8">Security KPIs and TVL / wallet tracking. Use Grafana for full metrics.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
            <div className="text-3xl font-bold text-[#00E5FF]">{summary?.totalProjects ?? 0}</div>
            <div className="text-sm text-gray-400 mt-1">Total projects</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
            <div className="text-3xl font-bold">{summary?.pendingAudits ?? 0}</div>
            <div className="text-sm text-gray-400 mt-1">Pending audits</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
            <div className="text-3xl font-bold">{summary?.completedAudits ?? 0}</div>
            <div className="text-sm text-gray-400 mt-1">Completed audits</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Link href="/dashboard/alerts?status=open" className="rounded-xl border border-white/10 bg-[#0B0F1E] p-4 hover:border-[#00E5FF]/50">
            <div className={`text-2xl font-bold ${(summary?.openAlertsP1 ?? 0) > 0 ? 'text-red-400' : 'text-gray-500'}`}>{summary?.openAlertsP1 ?? 0}</div>
            <div className="text-xs text-gray-400 mt-1">Open P1</div>
          </Link>
          <Link href="/dashboard/alerts?status=open" className="rounded-xl border border-white/10 bg-[#0B0F1E] p-4 hover:border-[#00E5FF]/50">
            <div className={`text-2xl font-bold ${(summary?.openAlertsP2 ?? 0) > 0 ? 'text-orange-400' : 'text-gray-500'}`}>{summary?.openAlertsP2 ?? 0}</div>
            <div className="text-xs text-gray-400 mt-1">Open P2</div>
          </Link>
          <Link href="/dashboard/alerts?status=open" className="rounded-xl border border-white/10 bg-[#0B0F1E] p-4 hover:border-[#00E5FF]/50">
            <div className="text-2xl font-bold text-gray-300">{summary?.openAlertsP3 ?? 0}</div>
            <div className="text-xs text-gray-400 mt-1">Open P3</div>
          </Link>
          <Link href="/dashboard/alerts?status=open" className="rounded-xl border border-white/10 bg-[#0B0F1E] p-4 hover:border-[#00E5FF]/50">
            <div className="text-2xl font-bold text-gray-500">{summary?.openAlertsP4 ?? 0}</div>
            <div className="text-xs text-gray-400 mt-1">Open P4</div>
          </Link>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
          <h2 className="text-lg font-semibold mb-2">Grafana</h2>
          <p className="text-sm text-gray-400 mb-4">Run <code className="text-[#00E5FF]">docker compose up -d</code> and open Grafana at port 3001 for full metrics and TVL monitoring.</p>
          <a href="http://localhost:3001" target="_blank" rel="noopener noreferrer" className="text-[#00E5FF] hover:underline">Open Grafana →</a>
        </div>
      </main>
    </div>
  );
}
