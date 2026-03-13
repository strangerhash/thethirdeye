'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import { getNavForRole } from '@/lib/roles';
import type { RoleKey } from '@/lib/roles';

export default function ExchangeSecurityPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const role = (user?.role || 'Developer') as RoleKey;
  const navItems = getNavForRole(role);
  const [tradeResult, setTradeResult] = useState<{ ok?: boolean; id?: string } | null>(null);
  const [anomalyResult, setAnomalyResult] = useState<{ symbol: string; anomalous?: boolean; reason?: string } | null>(null);
  const [anomalySymbol, setAnomalySymbol] = useState('BTC-USD');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace('/auth/signin');
  }, [loading, user, router]);

  const api = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

  const handleReportTrade = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const symbol = (form.querySelector('[name="symbol"]') as HTMLInputElement)?.value || '';
    const side = (form.querySelector('[name="side"]') as HTMLSelectElement)?.value || 'buy';
    const quantity = parseFloat((form.querySelector('[name="quantity"]') as HTMLInputElement)?.value || '0');
    const price = parseFloat((form.querySelector('[name="price"]') as HTMLInputElement)?.value || '0');
    if (!symbol || quantity <= 0 || price <= 0) return;
    setSubmitting(true);
    setTradeResult(null);
    fetch(`${api}/api/exchange-security/events/trade`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbol, side, quantity, price }),
    })
      .then((r) => r.json())
      .then(setTradeResult)
      .catch(() => setTradeResult({ ok: false }))
      .finally(() => setSubmitting(false));
  };

  const handleCheckAnomaly = () => {
    if (!anomalySymbol.trim()) return;
    setSubmitting(true);
    setAnomalyResult(null);
    fetch(`${api}/api/exchange-security/orderbook/${encodeURIComponent(anomalySymbol.trim())}/anomaly`, {
      credentials: 'include',
    })
      .then((r) => r.json())
      .then(setAnomalyResult)
      .catch(() => setAnomalyResult({ symbol: anomalySymbol, anomalous: false, reason: 'Request failed' }))
      .finally(() => setSubmitting(false));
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
              className={item.href === '/dashboard/exchange-security' ? 'text-sm text-[#00E5FF]' : 'text-sm hover:text-[#00E5FF]'}
            >
              {item.label}
            </Link>
          ))}
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Exchange security</h1>
        <p className="text-gray-400 mb-8">Report trade events and check order book anomalies (Solidus-style integration).</p>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
            <h2 className="text-lg font-semibold mb-4">Report trade event</h2>
            <form onSubmit={handleReportTrade} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Symbol</label>
                <input name="symbol" type="text" defaultValue="BTC-USD" className="w-full bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Side</label>
                <select name="side" className="w-full bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white">
                  <option value="buy">Buy</option>
                  <option value="sell">Sell</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Quantity</label>
                <input name="quantity" type="number" step="any" defaultValue="0.1" className="w-full bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Price</label>
                <input name="price" type="number" step="any" defaultValue="0" className="w-full bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white" />
              </div>
              <button type="submit" disabled={submitting} className="rounded bg-[#00E5FF] text-black px-4 py-2 text-sm font-semibold disabled:opacity-50">
                {submitting ? 'Sending…' : 'Report trade'}
              </button>
            </form>
            {tradeResult && (
              <p className="mt-4 text-sm text-gray-400">
                {tradeResult.ok ? 'Reported successfully.' : 'Report failed or exchange not configured.'}
              </p>
            )}
          </section>

          <section className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
            <h2 className="text-lg font-semibold mb-4">Order book anomaly</h2>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={anomalySymbol}
                onChange={(e) => setAnomalySymbol(e.target.value)}
                placeholder="e.g. BTC-USD"
                className="flex-1 bg-[#05070F] border border-white/20 rounded px-3 py-2 text-white"
              />
              <button
                type="button"
                onClick={handleCheckAnomaly}
                disabled={submitting}
                className="rounded bg-[#00E5FF] text-black px-4 py-2 text-sm font-semibold disabled:opacity-50"
              >
                Check
              </button>
            </div>
            {anomalyResult && (
              <div className="text-sm text-gray-300">
                <p>Symbol: {anomalyResult.symbol}</p>
                <p>Anomalous: {anomalyResult.anomalous ? 'Yes' : 'No'}</p>
                {anomalyResult.reason && <p className="text-gray-500">{anomalyResult.reason}</p>}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
