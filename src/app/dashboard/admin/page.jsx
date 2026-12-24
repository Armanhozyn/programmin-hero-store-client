import RequireAuth from '@/components/RequireAuth';
import AdminDashboard from '@/components/AdminDashboard';

export default function AdminDashboardPage() {
  return (
    <RequireAuth roles={['ADMIN']}>
      <AdminDashboard />
    </RequireAuth>
  );
}