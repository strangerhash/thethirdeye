'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import {
  getViewsForRole,
  getNavForRole,
  canCreateProject,
  canCreateAuditRequest,
  type RoleKey,
} from '@/lib/roles';

export default function DashboardPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const role = (user?.role || 'Developer') as RoleKey;
  const views = getViewsForRole(role);
  const navItems = getNavForRole(role);
  const canCreate = canCreateProject(role);
  const canAudit = canCreateAuditRequest(role);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05070F] flex items-center justify-center">
        <span className="text-gray-400">Loading...</span>
      </div>
    );
  }

  if (!user) return null;

  const show = (key: string) => views.includes(key);

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          The<span className="text-[#00E5FF]">ThirdEye</span>
        </Link>
        <div className="flex gap-4 items-center">
          <span className="text-xs text-gray-500">{role}</span>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm hover:text-[#00E5FF]">
              {item.label}
            </Link>
          ))}
          <SignOutButton className="text-sm text-gray-400 hover:underline" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400 mb-8">
          Welcome back, {user.email} · {role}
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {show('risk') && (
            <Link
              href="/dashboard/risk"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Risk dashboard</h2>
              <p className="text-sm text-gray-400">TVL, audits, and security KPIs</p>
            </Link>
          )}
          {show('projects') && (
            <>
              {canAudit && (
                <Link
                  href="/projects/new"
                  className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
                >
                  <h2 className="text-lg font-semibold mb-2">New audit</h2>
                  <p className="text-sm text-gray-400">Upload contract code and request a security audit</p>
                </Link>
              )}
              <Link
                href="/projects"
                className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
              >
                <h2 className="text-lg font-semibold mb-2">My projects</h2>
                <p className="text-sm text-gray-400">View and manage your audit projects</p>
              </Link>
            </>
          )}
          {show('audits') && (
            <Link
              href="/dashboard/audits"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Audit requests</h2>
              <p className="text-sm text-gray-400">View and manage audit requests</p>
            </Link>
          )}
          {show('monitoring') && (
            <Link
              href="/dashboard/monitoring"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Monitoring</h2>
              <p className="text-sm text-gray-400">Alerts, Defender, and observability</p>
            </Link>
          )}
          {show('exchange') && (
            <Link
              href="/dashboard/exchange-security"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Exchange security</h2>
              <p className="text-sm text-gray-400">Trade events, order book anomaly detection</p>
            </Link>
          )}
          {show('alerts') && (
            <Link
              href="/dashboard/alerts"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Alerts & incidents</h2>
              <p className="text-sm text-gray-400">P1–P4 alerts, status, playbooks</p>
            </Link>
          )}
          {show('compliance') && (
            <Link
              href="/dashboard/compliance"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Compliance</h2>
              <p className="text-sm text-gray-400">SOC 2 scope, policies, control validation</p>
            </Link>
          )}
          {show('executive') && (
            <Link
              href="/dashboard/executive"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Executive risk score</h2>
              <p className="text-sm text-gray-400">High-level risk overview</p>
            </Link>
          )}
          {show('auditlog') && (
            <Link
              href="/dashboard/audit-log"
              className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
            >
              <h2 className="text-lg font-semibold mb-2">Audit log</h2>
              <p className="text-sm text-gray-400">View action log (auth, projects, audit requests)</p>
            </Link>
          )}
          {show('overview') && (
            <div className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E]">
              <h2 className="text-lg font-semibold mb-2">Overview</h2>
              <p className="text-sm text-gray-400">Read-only access to TheThirdEye platform.</p>
            </div>
          )}
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Recent activity</h2>
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6 text-gray-400 text-sm">
            No recent activity. Create a project to get started.
          </div>
        </section>
      </main>
    </div>
  );
}
