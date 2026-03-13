'use client';

import { useRouter } from 'next/navigation';

export function SignOutButton({ className = 'text-sm text-gray-400 hover:underline' }: { className?: string }) {
  const router = useRouter();

  const handleSignOut = async () => {
    const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    try {
      await fetch(`${apiUrl}/api/auth/logout`, { method: 'POST', credentials: 'include' });
    } finally {
      window.location.href = '/auth/signin';
    }
  };

  return (
    <button type="button" onClick={handleSignOut} className={className}>
      Sign out
    </button>
  );
}
