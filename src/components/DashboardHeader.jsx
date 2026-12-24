'use client';

import { useAuth } from '@/context/AuthContext';

export default function DashboardHeader({ title }) {
  const { user } = useAuth();
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-sm text-gray-500">
        Signed in as {user?.name} ({user?.email}) · {user?.role}
      </p>
    </div>
  );
}