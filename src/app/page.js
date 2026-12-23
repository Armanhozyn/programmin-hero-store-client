'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import ProductControls from '@/components/ProductControls';
import Pagination from '@/components/Pagination';

function Catalog() {
  const router = useRouter();
  const params = useSearchParams();

  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || 'newest';
  const page = Number(params.get('page')) || 1;

  const [state, setState] = useState({ loading: true, error: '', data: null });

  useEffect(() => {
    let cancelled = false;
    const qs = new URLSearchParams();
    if (q) qs.set('q', q);
    if (category) qs.set('category', category);
    qs.set('sort', sort);
    qs.set('page', String(page));
    qs.set('limit', '12');

    setState((s) => ({ ...s, loading: true, error: '' }));

    api(`/api/products?${qs.toString()}`)
      .then((data) => {
        if (!cancelled) setState({ loading: false, error: '', data });
      })
      .catch((err) => {
        if (!cancelled) setState({ loading: false, error: err.message, data: null });
      });

    return () => {
      cancelled = true;
    };
  }, [q, category, sort, page]);

  function update(patch) {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, String(value));
      else next.delete(key);
    }
    if (!('page' in patch)) next.delete('page');
    router.push(`/?${next.toString()}`);
  }

  const { loading, error, data } = state;

  return (
    <main className="mx-auto max-w-6xl p-4">
      <h1 className="mb-4 text-2xl font-semibold">Products</h1>

      <ProductControls q={q} category={category} sort={sort} onChange={update} />

      {error && (
        <div role="alert" className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-60 animate-pulse rounded bg-gray-100" />
          ))}
        </div>
      )}

      {!loading && data && data.items.length === 0 && (
        <p className="rounded border p-8 text-center text-gray-500">
          No products match your search.
        </p>
      )}

      {!loading && data && data.items.length > 0 && (
        <>
          <p className="mb-3 text-sm text-gray-500">{data.total} products found</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={(p) => update({ page: p })}
          />
        </>
      )}
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <Catalog />
    </Suspense>
  );
}