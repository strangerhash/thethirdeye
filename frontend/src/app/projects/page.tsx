'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { SignOutButton } from '@/components/SignOutButton';
import { canCreateProject } from '@/lib/roles';
import { getNavForRole } from '@/lib/roles';
import type { RoleKey } from '@/lib/roles';

type Project = { id: string; name: string; status: string; createdAt: string };

export default function ProjectsPage() {
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userLoading && !user) router.replace('/auth/signin');
  }, [userLoading, user, router]);

  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${backendUrl}/api/projects`, { credentials: 'include' })
      .then((r) => r.ok ? r.json() : { projects: [] })
      .then((d) => {
        setProjects(d.projects || []);
      })
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  if (userLoading || !user) return null;

  const role = (user.role || 'Developer') as RoleKey;
  const navItems = getNavForRole(role);
  const showNewProject = canCreateProject(role);

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">The<span className="text-[#00E5FF]">ThirdEye</span></Link>
        <div className="flex gap-4 items-center">
          <Link href="/dashboard" className="text-sm hover:text-[#00E5FF]">Dashboard</Link>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm hover:text-[#00E5FF]">{item.label}</Link>
          ))}
          {showNewProject && (
            <Link href="/projects/new" className="rounded bg-[#00E5FF] text-black px-4 py-2 text-sm font-semibold">New project</Link>
          )}
          <SignOutButton className="text-sm text-gray-400" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Projects</h1>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : projects.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-12 text-center">
            <p className="text-gray-400 mb-6">No projects yet.</p>
            {showNewProject && (
              <Link href="/projects/new" className="inline-block rounded-lg bg-[#00E5FF] text-black px-6 py-3 font-semibold">Create first project</Link>
            )}
          </div>
        ) : (
          <ul className="space-y-4">
            {projects.map((p) => (
              <li key={p.id}>
                <Link href={`/projects/${p.id}`} className="block p-4 rounded-xl border border-white/10 bg-[#0B0F1E] hover:border-[#00E5FF]/50">
                  <span className="font-medium">{p.name}</span>
                  <span className="ml-4 text-sm text-gray-400">{p.status}</span>
                  <span className="ml-4 text-sm text-gray-500">{p.createdAt}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
