'use client';

import { useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { useOrderActions } from '@/hooks/useOrderActions';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/format';
import DashboardHeader from '@/components/DashboardHeader';
import OrdersTable from '@/components/OrdersTable';
import Pagination from '@/components/Pagination';
import SellerProducts from '@/components/SellerProducts';
import { ErrorBanner, EmptyState, Skeleton, StatCard, StatGridSkeleton } from '@/components/ui';

export default function SellerDashboard() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);

  const stats = useApi('/api/seller/stats');
  const orders = useApi(`/api/seller/orders?page=${page}&limit=8`);

  const actions = useOrderActions(async () => {
    stats.reload();
    orders.reload();
  });

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <DashboardHeader title="Seller dashboard" />

      <ErrorBanner message={stats.error} onRetry={stats.reload} />
      {stats.loading && !stats.data && <StatGridSkeleton />}
      {stats.data && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="Revenue" value={formatPrice(stats.data.revenueCents)} hint="Paid, approved and completed" />
          <StatCard label="Active listings" value={stats.data.activeListings} />
          <StatCard label="Pending approvals" value={stats.data.pendingApprovals} hint="Paid orders waiting for you" />
          <StatCard label="Completed orders" value={stats.data.completedOrders} />
        </div>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-semibold">Incoming orders</h2>
        <ErrorBanner message={orders.error} onRetry={orders.reload} />
        <ErrorBanner message={actions.error} />

        {orders.loading && !orders.data && <Skeleton rows={3} className="h-16" />}

        {orders.data && orders.data.items.length === 0 && (
          <EmptyState>No paid orders for your products yet.</EmptyState>
        )}

        {orders.data && orders.data.items.length > 0 && (
          <>
            <OrdersTable
              orders={orders.data.items}
              role={user.role}
              onAction={actions.run}
              busyId={actions.busyId}
              showCustomer
              sellerView
            />
            <Pagination
              page={orders.data.page}
              totalPages={orders.data.totalPages}
              onChange={setPage}
            />
          </>
        )}
      </section>

      <div className="mt-8 border-t pt-2">
        <SellerProducts />
      </div>
    </main>
  );
}