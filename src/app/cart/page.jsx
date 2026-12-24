'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items, setQuantity, removeItem } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const total = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);

  async function onCheckout() {
    setError('');

    if (!user) {
      router.push(`/login?next=${encodeURIComponent('/cart')}`);
      return;
    }
    if (user.role !== 'CUSTOMER') {
      setError('Only customer accounts can place orders. Log in with a customer account.');
      return;
    }

    setBusy(true);
    try {
      const data = await api('/api/orders/checkout', {
        method: 'POST',
        body: { items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) },
      });
      window.location.href = data.url;
    } catch (err) {
      setError(err.data?.errors?.[0]?.message || err.message);
      setBusy(false);
    }
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl p-6 text-center">
        <h1 className="text-2xl font-semibold">Your cart</h1>
        <p className="mt-4 rounded border p-8 text-gray-500">Your cart is empty.</p>
        <Link href="/" className="mt-4 inline-block underline">
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-2xl font-semibold">Your cart</h1>

      {error && (
        <div role="alert" className="mb-3 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <ul className="divide-y rounded border">
        {items.map((i) => (
          <li key={i.productId} className="flex items-center justify-between gap-3 p-3">
            <div>
              <Link href={`/products/${i.productId}`} className="font-medium underline">
                {i.title}
              </Link>
              <p className="text-sm text-gray-500">{formatPrice(i.priceCents)} each</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={99}
                value={i.quantity}
                onChange={(e) => setQuantity(i.productId, Number(e.target.value) || 1)}
                className="w-16 rounded border p-1"
              />
              <span className="w-20 text-right">{formatPrice(i.priceCents * i.quantity)}</span>
              <button onClick={() => removeItem(i.productId)} className="text-sm text-red-600 underline">
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold">Estimated total: {formatPrice(total)}</p>
          <p className="text-xs text-gray-500">The final price is confirmed by the server at checkout.</p>
        </div>
        <button
          onClick={onCheckout}
          disabled={busy}
          className="rounded bg-black px-5 py-2 text-white disabled:opacity-50"
        >
          {busy ? 'Redirecting…' : 'Checkout'}
        </button>
      </div>
    </main>
  );
}