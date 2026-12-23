import RequireAuth from '@/components/RequireAuth';
import DashboardPlaceholder from '@/components/DashboardPlaceholder';
import SellerProducts from '@/components/SellerProducts';

export default function SellerDashboardPage() {
  return (
    <RequireAuth roles={['SELLER']}>
      <DashboardPlaceholder title="Seller dashboard" />
      <SellerProducts />
    </RequireAuth>
  );
}