'use client';

import { useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { useOrderActions } from '@/hooks/useOrderActions';
import { useAuth } from '@/context/AuthContext';
import OrdersTable from '@/components/OrdersTable';
import Pagination from '@/components/Pagination';
import { ErrorBanner, EmptyState, Skeleton } from '@/components/ui';

const STATUSES = ['PENDING', 'PAID', 'APPROVED', 'COMPLETED', 'CANCELLED'];

export default function AdminOrders() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');

  const path = `/api/admin/orders?page=${page}&limit=8${status ? `&status=${status}` : ''}`;
  const { data, loading, error, reload } = useApi(path);
  const actions = useOrderActions(reload);

  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="rounded border p-2 text-sm"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {data && <span className="text-sm text-gray-500">{data.total} orders</span>}
      </div>

      <ErrorBanner message={error} onRetry={reload} />
      <ErrorBanner message={actions.error} />

      {loading && !data && <Skeleton rows={4} className="h-16" />}
      {data && data.items.length === 0 && <EmptyState>No orders found.</EmptyState>}

      {data && data.items.length > 0 && (
        <>
          <OrdersTable
            orders={data.items}
            role={user.role}
            onAction={actions.run}
            busyId={actions.busyId}
            showCustomer
          />
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}