'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';

type Scope = {
  soc2InScope?: string[];
  soc2OutOfScope?: string[];
  policies?: { name: string; url?: string; updatedAt?: string }[];
};

type ControlValidation = {
  lastRun: string;
  compliancePostureScore: number;
  passed: number;
  failed: number;
  total: number;
};

export default function ComplianceDashboardPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [scope, setScope] = useState<Scope | null>(null);
  const [validation, setValidation] = useState<ControlValidation | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

  useEffect(() => {
    fetch(`${apiUrl}/api/compliance/scope`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then(setScope)
      .catch(() => setScope(null));
  }, [apiUrl]);

  useEffect(() => {
    fetch(`${apiUrl}/api/automation/control-validation`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then(setValidation)
      .catch(() => setValidation(null));
  }, [apiUrl]);

  if (loading || !user) return null;

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">The<span className="text-[#00E5FF]">ThirdEye</span></Link>
        <div className="flex gap-4">
          <Link href="/dashboard" className="text-sm hover:text-[#00E5FF]">Dashboard</Link>
          <Link href="/dashboard/compliance" className="text-sm text-[#00E5FF]">Compliance</Link>
          <Link href="/dashboard/risk" className="text-sm hover:text-[#00E5FF]">Risk</Link>
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Compliance view</h1>
        <p className="text-gray-400 mb-8">SOC 2 scope, policies, and control validation. See docs for full RBAC.</p>

        <section className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">SOC 2 in scope</h2>
          <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
            {(scope?.soc2InScope ?? []).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Out of scope</h2>
          <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
            {(scope?.soc2OutOfScope ?? []).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Policies</h2>
          <ul className="text-gray-300 text-sm space-y-2">
            {(scope?.policies ?? []).map((p, i) => (
              <li key={i}>{p.name}{p.updatedAt && <span className="text-gray-500 ml-2">· {new Date(p.updatedAt).toLocaleDateString()}</span>}</li>
            ))}
          </ul>
        </section>

        {validation && (
          <section className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Control validation & posture score</h2>
            <div className="flex items-baseline gap-4 mb-2">
              <span className="text-3xl font-bold text-[#00E5FF]">{validation.compliancePostureScore}</span>
              <span className="text-gray-400">/ 100 (last run: {new Date(validation.lastRun).toLocaleString()})</span>
            </div>
            <p className="text-sm text-gray-400">{validation.passed}/{validation.total} controls passed. Run POST /api/automation/control-validation to refresh.</p>
          </section>
        )}

        <p className="text-sm text-gray-500">
          Full scope and policy docs: <code className="text-[#00E5FF]">docs/SOC2_SCOPE_AND_POLICIES.md</code>. Automated control validation and posture score are available via API.
        </p>
      </main>
    </div>
  );
}
