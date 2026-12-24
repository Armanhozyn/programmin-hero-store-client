const TRANSITIONS = {
  CUSTOMER: { PENDING: ['CANCELLED'] },
  SELLER: { PAID: ['APPROVED'], APPROVED: ['COMPLETED'] },
  ADMIN: {
    PENDING: ['CANCELLED'],
    PAID: ['APPROVED', 'COMPLETED', 'CANCELLED'],
    APPROVED: ['COMPLETED', 'CANCELLED'],
  },
};

export const ACTION_LABEL = {
  APPROVED: 'Approve',
  COMPLETED: 'Complete',
  CANCELLED: 'Cancel',
};

export function actionsFor(role, status) {
  return TRANSITIONS[role]?.[status] || [];
}