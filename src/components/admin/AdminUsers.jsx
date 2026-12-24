'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/context/AuthContext';
import Pagination from '@/components/Pagination';
import { ErrorBanner, NoticeBanner, EmptyState, Skeleton } from '@/components/ui';

const ROLE_OPTIONS = ['CUSTOMER', 'SELLER', 'ADMIN'];

export default function AdminUsers() {
  const { user: me } = useAuth();
  const [page, setPage] = useState(1);
  const [input, setInput] = useState('');
  const [q, setQ] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');

  const path = `/api/admin/users?page=${page}&limit=10${q ? `&q=${encodeURIComponent(q)}` : ''}`;
  const { data, loading, error, reload } = useApi(path);

  async function patchUser(u, body, question) {
    if (!window.confirm(question)) return;
    setBusyId(u.id);
    setActionError('');
    setNotice('');
    try {
      await api(`/api/admin/users/${u.id}`, { method: 'PATCH', body });
      setNotice(`Updated ${u.name}`);
      reload();
    } catch (err) {
      setActionError(err.data?.errors?.[0]?.message || err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
          setQ(input.trim());
        }}
        className="mb-3 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search name or email…"
          className="w-full max-w-sm rounded border p-2 text-sm"
        />
        <button type="submit" className="rounded bg-black px-3 py-2 text-sm text-white">
          Search
        </button>
      </form>

      <ErrorBanner message={error} onRetry={reload} />
      <ErrorBanner message={actionError} />
      <NoticeBanner message={notice} />

      {loading && !data && <Skeleton rows={5} className="h-12" />}
      {data && data.items.length === 0 && <EmptyState>No users match.</EmptyState>}

      {data && data.items.length > 0 && (
        <>
          <div className="overflow-x-auto rounded border bg-dark">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-3">User</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((u) => {
                  const isMe = u.id === me.id;
                  return (
                    <tr key={u.id} className="border-t">
                      <td className="p-3">
                        <div className="font-medium">
                          {u.name} {isMe && <span className="text-xs text-gray-500">(you)</span>}
                        </div>
                        <div className="text-xs text-gray-500">{u.email}</div>
                      </td>
                      <td className="p-3">
                        <select
                          value={u.role}
                          disabled={isMe || busyId === u.id}
                          onChange={(e) =>
                            patchUser(
                              u,
                              { role: e.target.value },
                              `Change ${u.name} to ${e.target.value}?`
                            )
                          }
                          className="rounded border p-1 text-sm disabled:opacity-50"
                        >
                          {ROLE_OPTIONS.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-3">
                        {u.isBlocked ? (
                          <span className="rounded bg-red-100 px-2 py-0.5 text-xs text-red-800">Blocked</span>
                        ) : (
                          <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-800">Active</span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          disabled={isMe || busyId === u.id}
                          onClick={() =>
                            patchUser(
                              u,
                              { isBlocked: !u.isBlocked },
                              `${u.isBlocked ? 'Unblock' : 'Block'} ${u.name}?`
                            )
                          }
                          className="rounded border px-2 py-1 text-xs disabled:opacity-50"
                        >
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}