import Link from 'next/link';
import { formatPrice } from '@/lib/format';

export default function ProductCard({ product }) {
  const outOfStock = product.stock <= 0;

  return (
    <Link
      href={`/products/${product.id}`}
      className="block rounded border bg-white p-4 transition hover:shadow"
    >
      <div className="mb-3 flex h-32 items-center justify-center rounded bg-gray-100 text-sm text-gray-400">
        {product.category}
      </div>
      <h3 className="font-medium">{product.title}</h3>
      <p className="text-sm text-gray-500">by {product.sellerName}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-semibold">{formatPrice(product.priceCents)}</span>
        {outOfStock ? (
          <span className="text-xs text-red-600">Out of stock</span>
        ) : (
          <span className="text-xs text-green-700">{product.stock} in stock</span>
        )}
      </div>
    </Link>
  );
}