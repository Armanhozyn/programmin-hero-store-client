'use client';

import { CATEGORIES } from '@/lib/categories';

export default function ProductControls({ q, category, sort, onChange }) {
  return (
    <form
      key={q}
      onSubmit={(e) => {
        e.preventDefault();
        onChange({ q: new FormData(e.currentTarget).get('q') });
      }}
      className="mb-6 flex flex-col gap-3 md:flex-row"
    >
      <input
        name="q"
        defaultValue={q}
        placeholder="Search products…"
        className="flex-1 rounded border p-2"
      />
      <select
        value={category}
        onChange={(e) => onChange({ category: e.target.value })}
        className="rounded border p-2"
      >
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        value={sort}
        onChange={(e) => onChange({ sort: e.target.value })}
        className="rounded border p-2"
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: low to high</option>
        <option value="price_desc">Price: high to low</option>
      </select>
      <button type="submit" className="rounded bg-black px-4 py-2 text-white">
        Search
      </button>
    </form>
  );
}