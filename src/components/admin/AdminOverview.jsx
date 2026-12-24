'use client';

import { useApi } from '@/hooks/useApi';
import { formatPrice } from '@/lib/format';
import BarChart from '@/components/BarChart';
import { ErrorBanner, Skeleton, StatCard, StatGridSkeleton } from '@/components/ui';

export default function AdminOverview() {
  const { data, loading, error, reload } = useApi('/api/admin/stats');

  return (
    <section>
      <ErrorBanner message={error} onRetry={reload} />

      {loading && !data && (
        <>
          <StatGridSkeleton />
          <div className="mt-6">
            <Skeleton rows={1} className="h-56" />
          </div>
        </>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard label="GMV" value={formatPrice(data.gmvCents)} hint="Paid, approved and completed orders" />
            <StatCard label="Orders" value={data.totalOrders} hint={`${data.paidOrders} paid or fulfilled`} />
            <StatCard
              label="Users"
              value={data.totalUsers}
              hint={`${data.usersByRole.CUSTOMER} customers · ${data.usersByRole.SELLER} sellers · ${data.usersByRole.ADMIN} admins`}
            />
            <StatCard label="Active listings" value={data.activeListings} hint={`${data.blockedUsers} blocked users`} />
          </div>

          <div className="mt-6 rounded border bg-dark p-4">
            <h3 className="mb-4 font-medium">GMV, last 7 days</h3>
            <BarChart
              label="Bar chart of GMV for the last 7 days"
              format={(v) => formatPrice(v)}
              data={data.series.map((s) => ({
                label: new Date(`${s.date}T00:00:00Z`).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  timeZone: 'UTC',
                }),
                value: s.gmvCents,
              }))}
            />
          </div>
        </>
      )}
    </section>
  );
}