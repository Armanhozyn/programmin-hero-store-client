import { Suspense } from 'react';
import ProductDetail from './ProductDetail';

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading product...</p>}>
      <ProductDetail />
    </Suspense>
  );
}