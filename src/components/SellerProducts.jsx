'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { CATEGORIES } from '@/lib/categories';
import { formatPrice } from '@/lib/format';

const emptyForm = { title: '', description: '', price: '', category: CATEGORIES[0], stock: '' };

export default function SellerProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api('/api/products/mine');
      setProducts(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function startNew() {
    setError('');
    setNotice('');
    setForm(emptyForm);
    setEditingId('new');
  }

  function startEdit(p) {
    setError('');
    setNotice('');
    setForm({
      title: p.title,
      description: p.description,
      price: (p.priceCents / 100).toFixed(2),
      category: p.category,
      stock: String(p.stock),
    });
    setEditingId(p.id);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const body = {
      title: form.title,
      description: form.description,
      priceCents: Math.round(Number(form.price) * 100),
      category: form.category,
      stock: Number(form.stock),
    };
    try {
      if (editingId === 'new') {
        await api('/api/products', { method: 'POST', body });
        setNotice('Product created');
      } else {
        await api(`/api/products/${editingId}`, { method: 'PATCH', body });
        setNotice('Product updated');
      }
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.data?.errors?.[0]?.message || err.message);
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(p) {
    if (!confirm(`Delete "${p.title}"?`)) return;
    setError('');
    try {
      const data = await api(`/api/products/${p.id}`, { method: 'DELETE' });
      setNotice(data.message);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">My products</h2>
        <button onClick={startNew} className="rounded bg-black px-3 py-1 text-white">
          New product
        </button>
      </div>

      {error && (
        <div role="alert" className="mb-3 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {notice && <div className="mb-3 rounded bg-green-50 p-3 text-sm text-green-700">{notice}</div>}

      {editingId !== null && (
        <form onSubmit={onSubmit} className="mb-6 space-y-3 rounded border p-4">
          <h3 className="font-medium">{editingId === 'new' ? 'Create product' : 'Edit product'}</h3>
          <input required placeholder="Title" value={form.title} onChange={update('title')} className="w-full rounded border p-2" />
          <textarea required placeholder="Description (10+ characters)" value={form.description} onChange={update('description')} rows={3} className="w-full rounded border p-2" />
          <div className="grid gap-3 md:grid-cols-3">
            <input required type="number" min="0.01" step="0.01" placeholder="Price (USD)" value={form.price} onChange={update('price')} className="rounded border p-2" />
            <select value={form.category} onChange={update('category')} className="rounded border p-2">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input required type="number" min="0" step="1" placeholder="Stock" value={form.stock} onChange={update('stock')} className="rounded border p-2" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button type="button" onClick={() => setEditingId(null)} className="rounded border px-4 py-2">
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded bg-gray-100" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="rounded border p-8 text-center text-gray-500">
          You have no products yet. Click “New product” to add one.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-2">Title</th>
                <th className="p-2">Category</th>
                <th className="p-2">Price</th>
                <th className="p-2">Stock</th>
                <th className="p-2" />
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="p-2">{p.title}</td>
                  <td className="p-2">{p.category}</td>
                  <td className="p-2">{formatPrice(p.priceCents)}</td>
                  <td className="p-2">{p.stock}</td>
                  <td className="space-x-2 p-2 text-right">
                    <button onClick={() => startEdit(p)} className="underline">Edit</button>
                    <button onClick={() => onDelete(p)} className="text-red-600 underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}