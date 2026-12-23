import RequireAuth from '@/components/RequireAuth';
import DashboardPlaceholder from '@/components/DashboardPlaceholder';

export default function AdminDashboardPage() {
  return (
    <RequireAuth roles={['ADMIN']}>
      <DashboardPlaceholder title="Admin dashboard" />
    </RequireAuth>
  );
}