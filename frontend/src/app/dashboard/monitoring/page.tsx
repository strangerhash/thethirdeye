'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import { getNavForRole } from '@/lib/roles';
import type { RoleKey } from '@/lib/roles';

export default function MonitoringPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const role = (user?.role || 'Developer') as RoleKey;
  const navItems = getNavForRole(role);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  if (loading || !user) return null;

  const grafanaUrl = process.env.NEXT_PUBLIC_GRAFANA_URL || 'http://localhost:3001';
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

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
              className={`text-sm ${item.href === '/dashboard/monitoring' ? 'text-[#00E5FF]' : 'hover:text-[#00E5FF]'}`}
            >
              {item.label}
            </Link>
          ))}
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Monitoring</h1>
        <p className="text-gray-400 mb-8">Alerts, Defender, and observability. Use Grafana for full metrics.</p>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/dashboard/risk"
            className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
          >
            <h2 className="text-lg font-semibold mb-2">Risk dashboard</h2>
            <p className="text-sm text-gray-400">TVL, audits, and security KPIs</p>
          </Link>
          <a
            href={grafanaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50"
          >
            <h2 className="text-lg font-semibold mb-2">Grafana</h2>
            <p className="text-sm text-gray-400">Open Grafana for dashboards and alerts</p>
          </a>
        </div>

        <section className="mt-8 rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
          <h2 className="text-lg font-semibold mb-4">API & webhooks</h2>
          <ul className="text-sm text-gray-400 space-y-2">
            <li>• Backend metrics: <code className="text-gray-300">{backendUrl}/metrics</code></li>
            <li>• Defender / PagerDuty webhooks: configure in backend monitoring settings.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
