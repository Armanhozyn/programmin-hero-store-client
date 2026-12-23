'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { dashboardPathFor } from '@/lib/auth';

export default function RequireAuth({ roles, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const allowed = user && (!roles || roles.includes(user.role));

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    } else if (!allowed) {
      router.replace(dashboardPathFor(user.role));
    }
  }, [loading, user, allowed, pathname, router]);

  if (loading || !allowed) {
    return <div className="p-8 text-gray-500 animate-pulse">Loading…</div>;
  }

  return children;
}