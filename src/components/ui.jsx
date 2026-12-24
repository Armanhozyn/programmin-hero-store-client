export function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mb-4 flex items-center justify-between rounded bg-red-50 p-3 text-sm text-red-700"
    >
      <span>{message}</span>
      {onRetry && (
        <button onClick={onRetry} className="ml-4 underline">
          Retry
        </button>
      )}
    </div>
  );
}

export function NoticeBanner({ message }) {
  if (!message) return null;
  return <div className="mb-4 rounded bg-green-50 p-3 text-sm text-green-700">{message}</div>;
}

export function EmptyState({ children }) {
  return <div className="rounded border p-8 text-center text-gray-500">{children}</div>;
}

export function Skeleton({ rows = 4, className = 'h-12' }) {
  return (
    <div className="space-y-2" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className={`animate-pulse rounded bg-gray-100 ${className}`} />
      ))}
    </div>
  );
}

export function StatCard({ label, value, hint }) {
  return (
    <div className="rounded border bg-dark p-4">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
      {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
    </div>
  );
}

const STATUS_STYLES = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PAID: 'bg-green-100 text-green-800',
  APPROVED: 'bg-blue-100 text-blue-800',
  COMPLETED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-gray-200 text-gray-700',
  FAILED: 'bg-red-100 text-red-800',
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
        STATUS_STYLES[status] || 'bg-gray-100 text-gray-700'
      }`}
    >
      {status}
    </span>
  );
}

export function StatGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-24 animate-pulse rounded bg-gray-100" />
      ))}
    </div>
  );
}