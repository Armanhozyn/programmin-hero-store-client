'use client';

import { useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { formatPrice } from '@/lib/format';
import Pagination from '@/components/Pagination';
import { ErrorBanner, EmptyState, Skeleton, StatusBadge } from '@/components/ui';

export default function AdminPayments() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useApi(`/api/admin/payments?page=${page}&limit=10`);

  return (
    <section>
      <ErrorBanner message={error} onRetry={reload} />
      {loading && !data && <Skeleton rows={5} className="h-12" />}
      {data && data.items.length === 0 && <EmptyState>No payments yet.</EmptyState>}

      {data && data.items.length > 0 && (
        <>
          <div className="overflow-x-auto rounded border bg-dark">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Order</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Provider</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Verified</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-3">#{p.id}</td>
                    <td className="p-3">
                      #{p.orderId} <StatusBadge status={p.orderStatus} />
                    </td>
                    <td className="p-3">
                      <div>{p.customerName}</div>
                      <div className="text-xs text-gray-500">{p.customerEmail}</div>
                    </td>
                    <td className="p-3">{formatPrice(p.amountCents)}</td>
                    <td className="p-3">{p.provider}</td>
                    <td className="p-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="p-3">{p.rawVerified ? '✓ webhook' : '—'}</td>
                    <td className="p-3">{new Date(p.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}