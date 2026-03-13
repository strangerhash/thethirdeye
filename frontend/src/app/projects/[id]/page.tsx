'use client';

import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';

type Project = { id: string; name: string; status: string; sourceCode?: string; createdAt: string };

export default function ProjectDetailPage() {
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const params = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userLoading && !user) router.replace('/auth/signin');
  }, [userLoading, user, router]);

  useEffect(() => {
    const id = params?.id as string;
    if (!id) return;
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    fetch(`${backendUrl}/api/projects/${id}`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setProject(d?.project || null))
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [params?.id]);

  if (userLoading || !user) return null;

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">The<span className="text-[#00E5FF]">ThirdEye</span></Link>
        <Link href="/projects" className="text-sm text-gray-400 hover:underline">← Projects</Link>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {loading && <p className="text-gray-400">Loading...</p>}
        {!loading && !project && <p className="text-red-400">Project not found</p>}
        {!loading && project && (
          <>
            <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
            <p className="text-gray-400 mb-6">Status: {project.status} · Created {project.createdAt}</p>
            {project.sourceCode && (
              <div className="rounded-xl border border-white/10 bg-[#0B0F1E] p-6">
                <h2 className="text-lg font-semibold mb-4">Source code</h2>
                <pre className="text-sm text-gray-300 overflow-auto max-h-96 whitespace-pre">{project.sourceCode}</pre>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
