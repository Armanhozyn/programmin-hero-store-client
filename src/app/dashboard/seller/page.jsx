import RequireAuth from '@/components/RequireAuth';
import SellerDashboard from '@/components/SellerDashboard';

export default function SellerDashboardPage() {
  return (
    <RequireAuth roles={['SELLER']}>
      <SellerDashboard />
    </RequireAuth>
  );
}