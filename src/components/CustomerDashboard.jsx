'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApi } from '@/hooks/useApi';
import { useOrderActions } from '@/hooks/useOrderActions';
import { useAuth } from '@/context/AuthContext';
import DashboardHeader from '@/components/DashboardHeader';
import OrdersTable from '@/components/OrdersTable';
import Pagination from '@/components/Pagination';
import { ErrorBanner, EmptyState, Skeleton } from '@/components/ui';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useApi(`/api/orders/mine?page=${page}&limit=5`);
  const actions = useOrderActions(reload);

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <DashboardHeader title="My orders" />

      <ErrorBanner message={error} onRetry={reload} />
      <ErrorBanner message={actions.error} />

      {loading && !data && <Skeleton rows={4} className="h-16" />}

      {data && data.items.length === 0 && (
        <EmptyState>
          You have not placed any orders yet.{' '}
          <Link href="/" className="underline">
            Start shopping
          </Link>
        </EmptyState>
      )}

      {data && data.items.length > 0 && (
        <>
          <p className="mb-3 text-sm text-gray-500">{data.total} orders</p>
          <OrdersTable
            orders={data.items}
            role={user.role}
            onAction={actions.run}
            busyId={actions.busyId}
          />
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </main>
  );
}