'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';

export type UserRole = string;
export type User = { id: string; email?: string | null; name?: string | null; role?: UserRole };

export function useUser(): { user: User | null; loading: boolean } {
  const { data: session, status } = useSession();
  const [backendUser, setBackendUser] = useState<User | null>(null);
  const [backendLoading, setBackendLoading] = useState(true);

  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      setBackendUser(null);
      setBackendLoading(false);
      return;
    }
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${backendUrl}/api/auth/me`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setBackendUser(d?.user ? { id: d.user.id, email: d.user.email, name: d.user.name, role: d.user.role } : null))
      .catch(() => setBackendUser(null))
      .finally(() => setBackendLoading(false));
  }, [status, session]);

  if (status === 'loading' || (status === 'unauthenticated' && backendLoading)) {
    return { user: null, loading: true };
  }
  if (session?.user) {
    return { user: { id: (session.user as { id?: string }).id || '', email: session.user.email, name: session.user.name, role: (session.user as { role?: string }).role }, loading: false };
  }
  return { user: backendUser, loading: false };
}
