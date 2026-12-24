'use client';

import { useCallback, useState } from 'react';
import { api } from '@/lib/api';

export function useOrderActions(onDone) {
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');

  const run = useCallback(
    async (order, status) => {
      if (!window.confirm(`Change order #${order.id} to ${status}?`)) return;
      setBusyId(order.id);
      setError('');
      try {
        await api(`/api/orders/${order.id}/status`, { method: 'PATCH', body: { status } });
        if (onDone) await onDone();
      } catch (err) {
        setError(err.message);
      } finally {
        setBusyId(null);
      }
    },
    [onDone]
  );

  return { busyId, error, run };
}