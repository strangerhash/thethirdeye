'use client';

import Link from 'next/link';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';

export default function HomePage() {
  const { user, loading } = useUser();

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          The<span className="text-[#00E5FF]">ThirdEye</span>
        </Link>
        <div className="flex items-center gap-4">
          {loading && <span className="text-sm text-gray-400">Loading...</span>}
          {!loading && user && (
            <>
              <Link href="/dashboard" className="text-sm hover:text-[#00E5FF]">Dashboard</Link>
              <Link href="/projects" className="text-sm hover:text-[#00E5FF]">Projects</Link>
              <span className="text-sm text-gray-400">{user.email}</span>
              <SignOutButton className="text-sm text-red-400 hover:underline" />
            </>
          )}
          {!loading && !user && (
            <>
              <Link href="/auth/signin" className="text-sm hover:text-[#00E5FF]">Sign in</Link>
              <Link href="/auth/signup" className="rounded bg-[#00E5FF] text-black px-4 py-2 text-sm font-semibold hover:opacity-90">Get started</Link>
            </>
          )}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Your Protocol. <span className="text-[#00E5FF]">Fortified.</span> Proven.
        </h1>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Enterprise-grade smart contract audits, real-time on-chain threat monitoring, and end-to-end security infrastructure for DeFi protocols.
        </p>
        {!user && (
          <Link href="/auth/signin" className="inline-block rounded-lg bg-[#00E5FF] text-black px-8 py-4 font-semibold hover:opacity-90">
            Sign in to request audit
          </Link>
        )}
        {user && (
          <Link href="/projects/new" className="inline-block rounded-lg bg-[#00E5FF] text-black px-8 py-4 font-semibold hover:opacity-90">
            New project / Upload code
          </Link>
        )}
      </main>
    </div>
  );
}
