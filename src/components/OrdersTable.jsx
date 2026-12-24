'use client';

import { formatPrice } from '@/lib/format';
import { actionsFor, ACTION_LABEL } from '@/lib/orderActions';
import { StatusBadge } from '@/components/ui';

export default function OrdersTable({
  orders,
  role,
  onAction,
  busyId,
  showCustomer = false,
  sellerView = false,
}) {
  return (
    <div className="overflow-x-auto rounded border bg-dark">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="p-3">Order</th>
            {showCustomer && <th className="p-3">Customer</th>}
            <th className="p-3">Items</th>
            <th className="p-3">{sellerView ? 'Your total' : 'Total'}</th>
            <th className="p-3">Status</th>
            <th className="p-3">Payment</th>
            <th className="p-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => {
            const actions = onAction ? actionsFor(role, o.status) : [];
            return (
              <tr key={o.id} className="border-t align-top">
                <td className="p-3">
                  <div className="font-medium">#{o.id}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </div>
                </td>
                {showCustomer && (
                  <td className="p-3">
                    <div>{o.customerName}</div>
                    <div className="text-xs text-gray-500">{o.customerEmail}</div>
                  </td>
                )}
                <td className="p-3">
                  <ul className="space-y-1">
                    {o.items.map((i) => (
                      <li key={`${o.id}-${i.productId}`}>
                        {i.quantity} × {i.title}{' '}
                        <span className="text-gray-500">({formatPrice(i.unitPriceCents)})</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 font-medium">
                  {formatPrice(sellerView ? o.sellerSubtotalCents : o.totalCents)}
                </td>
                <td className="p-3">
                  <StatusBadge status={o.status} />
                </td>
                <td className="p-3">
                  {o.payment ? <StatusBadge status={o.payment.status} /> : '—'}
                </td>
                <td className="space-x-2 p-3 text-right">
                  {actions.map((status) => (
                    <button
                      key={status}
                      disabled={busyId === o.id}
                      onClick={() => onAction(o, status)}
                      className={`rounded border px-2 py-1 text-xs disabled:opacity-50 ${
                        status === 'CANCELLED' ? 'text-red-600' : ''
                      }`}
                    >
                      {ACTION_LABEL[status]}
                    </button>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}