export function dashboardPathFor(role) {
  if (role === 'ADMIN') return '/dashboard/admin';
  if (role === 'SELLER') return '/dashboard/seller';
  return '/dashboard/customer';
}

export function getRedirectPath(next, role) {
  const fallback = dashboardPathFor(role);

  if (!next || typeof next !== 'string') return fallback;
  if (!next.startsWith('/') || next.startsWith('//')) return fallback;
  if (next.includes('\\') || next.includes('://')) return fallback;
  if (next.startsWith('/login') || next.startsWith('/register')) return fallback;

  const match = next.match(/^\/dashboard\/(customer|seller|admin)(\/|\?|$)/);
  if (match && match[1] !== role.toLowerCase()) return fallback;

  return next;
}