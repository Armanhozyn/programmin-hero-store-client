'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPlaceholder({ title }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  async function onLogout() {
    await logout();
    router.replace('/login');
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-gray-600">
        Signed in as {user.name} ({user.email}) · role: {user.role}
      </p>
      <button onClick={onLogout} className="mt-4 rounded border px-3 py-1">
        Log out
      </button>
    </main>
  );
}