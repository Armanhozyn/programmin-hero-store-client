'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api(`/api/products/${id}`)
      .then((data) => {
        if (!cancelled) setProduct(data.product);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl animate-pulse p-6 text-gray-400">Loading…</div>;
  }

  if (error || !product) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <div role="alert" className="rounded bg-red-50 p-3 text-red-700">
          {error || 'Product not found'}
        </div>
        <Link href="/" className="mt-4 inline-block underline">
          Back to products
        </Link>
      </main>
    );
  }

  const outOfStock = product.stock <= 0;

  function onAdd() {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-sm underline">
        ← Back to products
      </Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="flex h-64 items-center justify-center rounded bg-gray-100 text-gray-400">
          {product.category}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="mt-1 text-sm text-gray-500">Sold by {product.sellerName}</p>
          <p className="mt-3 text-2xl font-bold">{formatPrice(product.priceCents)}</p>
          <p className="mt-3 text-gray-700">{product.description}</p>
          <p className="mt-3 text-sm">
            {outOfStock ? (
              <span className="text-red-600">Out of stock</span>
            ) : (
              <span className="text-green-700">{product.stock} in stock</span>
            )}
          </p>

          {!outOfStock && (
            <div className="mt-4 flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.min(product.stock, Math.max(1, Number(e.target.value) || 1)))
                }
                className="w-20 rounded border p-2"
              />
              <button onClick={onAdd} className="rounded bg-black px-4 py-2 text-white">
                Add to cart
              </button>
              {added && <span className="text-sm text-green-700">Added!</span>}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}