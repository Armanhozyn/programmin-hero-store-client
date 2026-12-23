'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { dashboardPathFor } from '@/lib/auth';

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const { count } = useCart();
  const router = useRouter();

  async function onLogout() {
    await logout();
    router.replace('/login');
  }

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-semibold">
          Store
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/cart">Cart ({count})</Link>
          {loading ? null : user ? (
            <>
              <Link href={dashboardPathFor(user.role)}>Dashboard</Link>
              <button onClick={onLogout} className="rounded border px-3 py-1">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link href="/register" className="rounded bg-black px-3 py-1 text-white">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}