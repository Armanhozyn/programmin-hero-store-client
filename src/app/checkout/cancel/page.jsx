'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import RequireAuth from '@/components/RequireAuth';

function CancelInner() {
  const params = useSearchParams();
  const orderId = params.get('order_id');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function releaseOrder() {
    setBusy(true);
    setError('');
    try {
      await api(`/api/orders/${orderId}/status`, { method: 'PATCH', body: { status: 'CANCELLED' } });
      setMessage('Order cancelled and your items were released.');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <h1 className="text-2xl font-semibold">Payment cancelled</h1>
      <p className="mt-2 text-gray-600">
        You were not charged. Your items stay reserved for about 30 minutes unless you cancel the order.
      </p>

      {error && (
        <div role="alert" className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {message && <div className="mt-4 rounded bg-green-50 p-3 text-sm text-green-700">{message}</div>}

      <div className="mt-6 flex justify-center gap-3">
        {orderId && !message && (
          <button onClick={releaseOrder} disabled={busy} className="rounded border px-4 py-2 disabled:opacity-50">
            {busy ? 'Cancelling…' : 'Cancel order and release items'}
          </button>
        )}
        <Link href="/cart" className="rounded bg-black px-4 py-2 text-white">
          Back to cart
        </Link>
      </div>
    </main>
  );
}

export default function CancelPage() {
  return (
    <RequireAuth roles={['CUSTOMER']}>
      <Suspense fallback={null}>
        <CancelInner />
      </Suspense>
    </RequireAuth>
  );
}