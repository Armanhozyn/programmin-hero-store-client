'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getRedirectPath } from '@/lib/auth';

function RegisterForm() {
  const { user, loading, register } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next');

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace(getRedirectPath(next, user.role));
  }, [loading, user, next, router]);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const u = await register(form.name, form.email, form.password);
      router.replace(getRedirectPath(next, u.role));
    } catch (err) {
      const first = err.data?.errors?.[0]?.message;
      setError(first || err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-semibold">Create account</h1>

      {error && (
        <div role="alert" className="mb-3 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3">
        <input required placeholder="Full name" value={form.name} onChange={update('name')} className="w-full rounded border p-2" />
        <input type="email" required placeholder="Email" value={form.email} onChange={update('email')} className="w-full rounded border p-2" />
        <input type="password" required minLength={8} placeholder="Password (8+ characters)" value={form.password} onChange={update('password')} className="w-full rounded border p-2" />
        <button type="submit" disabled={submitting} className="w-full rounded bg-black p-2 text-white disabled:opacity-50">
          {submitting ? 'Creating…' : 'Register'}
        </button>
      </form>

      <p className="mt-4 text-sm">
        Already registered? <Link href="/login" className="underline">Log in</Link>
      </p>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}