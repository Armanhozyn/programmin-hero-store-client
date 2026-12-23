import RequireAuth from '@/components/RequireAuth';
import DashboardPlaceholder from '@/components/DashboardPlaceholder';

export default function CustomerDashboardPage() {
  return (
    <RequireAuth roles={['CUSTOMER']}>
      <DashboardPlaceholder title="Customer dashboard" />
    </RequireAuth>
  );
}