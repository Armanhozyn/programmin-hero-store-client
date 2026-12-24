'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/context/CartContext';
import RequireAuth from '@/components/RequireAuth';

function SuccessInner() {
  const params = useSearchParams();
  const orderId = params.get('order_id');
  const { clear } = useCart();

  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    let tries = 0;

    async function poll() {
      try {
        const data = await api(`/api/orders/${orderId}`);
        if (cancelled) return;
        setOrder(data.order);
        if (data.order.status !== 'PENDING') return;
      } catch (err) {
        if (!cancelled) setError(err.message);
        return;
      }
      tries += 1;
      if (tries >= 15) {
        if (!cancelled) setTimedOut(true);
        return;
      }
      setTimeout(poll, 2000);
    }

    poll();
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (!orderId) {
    return <main className="p-6">No order specified.</main>;
  }

  const confirmed = order && order.status !== 'PENDING';

  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      {error && (
        <div role="alert" className="rounded bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      {!error && !confirmed && !timedOut && (
        <div>
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
          <p>Confirming your payment…</p>
        </div>
      )}

      {!error && !confirmed && timedOut && (
        <p className="rounded bg-yellow-50 p-4 text-yellow-800">
          Your payment is still being confirmed. Check your order again in a minute.
        </p>
      )}

      {confirmed && (
        <div>
          <h1 className="text-2xl font-semibold">
            {order.status === 'CANCELLED' ? 'Order cancelled' : 'Payment confirmed'}
          </h1>
          <p className="mt-2 text-gray-600">
            Order #{order.id} · {formatPrice(order.totalCents)} · status {order.status}
          </p>
        </div>
      )}

      <Link href="/dashboard/customer" className="mt-6 inline-block underline">
        Go to my dashboard
      </Link>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <RequireAuth roles={['CUSTOMER']}>
      <Suspense fallback={null}>
        <SuccessInner />
      </Suspense>
    </RequireAuth>
  );
}