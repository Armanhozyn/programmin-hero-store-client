'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/DashboardHeader';
import AdminOverview from '@/components/admin/AdminOverview';
import AdminOrders from '@/components/admin/AdminOrders';
import AdminPayments from '@/components/admin/AdminPayments';
import AdminUsers from '@/components/admin/AdminUsers';

const TABS = [
  ['overview', 'Overview'],
  ['orders', 'Orders'],
  ['payments', 'Payments'],
  ['users', 'Users'],
];

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <DashboardHeader title="Admin dashboard" />

      <div className="mb-6 flex gap-2 overflow-x-auto border-b">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`whitespace-nowrap px-4 py-2 text-sm ${
              tab === key ? 'border-b-2 border-black font-medium' : 'text-gray-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && <AdminOverview />}
      {tab === 'orders' && <AdminOrders />}
      {tab === 'payments' && <AdminPayments />}
      {tab === 'users' && <AdminUsers />}
    </main>
  );
}