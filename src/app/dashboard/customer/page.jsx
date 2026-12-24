import RequireAuth from '@/components/RequireAuth';
import CustomerDashboard from '@/components/CustomerDashboard';

export default function CustomerDashboardPage() {
  return (
    <RequireAuth roles={['CUSTOMER']}>
      <CustomerDashboard />
    </RequireAuth>
  );
}