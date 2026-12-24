'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '@/context/AuthContext';
import { getRedirectPath } from '@/lib/auth';

const DEMO_ACCOUNTS = [
  { role: 'Customer', email: 'customer1@store.com', password: 'Password123!' },
  { role: 'Seller', email: 'seller1@store.com', password: 'Password123!' },
  { role: 'Admin', email: 'admin@store.com', password: 'Password123!' },
];

function LoginForm() {
  const { user, loading, login, googleLogin } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace(getRedirectPath(next, user.role));
  }, [loading, user, next, router]);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const u = await login(email, password);
      router.replace(getRedirectPath(next, u.role));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function onGoogle(credentialResponse) {
    setError('');
    try {
      const u = await googleLogin(credentialResponse.credential);
      router.replace(getRedirectPath(next, u.role));
    } catch (err) {
      setError(err.message);
    }
  }

  function fillDemo(account) {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  }

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-semibold">Log in</h1>

      {error && (
        <div role="alert" className="mb-3 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="email"
          required
          autoComplete="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded border p-2"
        />
        <input
          type="password"
          required
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded border p-2"
        />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded bg-black p-2 text-white disabled:opacity-50"
        >
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
        <div className="mt-4 flex justify-center">
          <GoogleLogin onSuccess={onGoogle} onError={() => setError('Google login failed')} />
        </div>
      )}

      <div className="mt-6 rounded border bg-gray-50 p-4">
        <h2 className="mb-1 font-semibold">Demo accounts</h2>
        <p className="mb-3 text-sm text-gray-600">Click a role to fill in the credentials.</p>
        <div className="space-y-2">
          {DEMO_ACCOUNTS.map((a) => (
            <button
              key={a.role}
              type="button"
              onClick={() => fillDemo(a)}
              className="w-full rounded border bg-white p-2 text-left text-sm hover:bg-gray-100"
            >
              <span className="font-medium">{a.role}</span>
              <br />
              <span className="text-gray-600">{a.email}</span>
              <br />
              <span className="text-gray-600">{a.password}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm">
        No account?{' '}
        <Link
          href={next ? `/register?next=${encodeURIComponent(next)}` : '/register'}
          className="underline"
        >
          Register
        </Link>
      </p>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <LoginForm />
    </Suspense>
  );
}