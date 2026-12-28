export const ROLES = {
  ADMIN: 'admin',
  WAREHOUSE: 'warehouse',
  PURCHASING: 'purchasing',
  TECHNOLOGIST: 'technologist',
  ACCOUNTANT: 'accountant',
  ANALYST: 'analyst',
};

export const ROLE_LABELS = {
  admin: 'Адміністратор',
  warehouse: 'Складський працівник',
  purchasing: 'Закупівлі',
  technologist: 'Технолог виробництва',
  accountant: 'Бухгалтер',
  analyst: 'Аналітик',
};

const { ADMIN, WAREHOUSE, PURCHASING, TECHNOLOGIST, ACCOUNTANT, ANALYST } = ROLES;

export const ALL_ROLES = Object.values(ROLES);

export const PERMISSIONS = {
  createReceipt: [WAREHOUSE, PURCHASING, ADMIN],
  createIssue: [WAREHOUSE, TECHNOLOGIST, ADMIN],
  manageBatches: [TECHNOLOGIST, ADMIN],
  managePurchaseRequests: [PURCHASING, ADMIN],
};

export const PAGE_ACCESS = {
  stock: ALL_ROLES,
  receipts: [WAREHOUSE, PURCHASING, ACCOUNTANT, ADMIN],
  issues: [WAREHOUSE, TECHNOLOGIST, ACCOUNTANT, ADMIN],
  batches: [TECHNOLOGIST, WAREHOUSE, ADMIN],
  purchaseRequests: [PURCHASING, ANALYST, ADMIN],
  reports: [ACCOUNTANT, ANALYST, ADMIN],
  references: [ADMIN],
  users: [ADMIN],
};

export const NAV_ITEMS = [
  { path: '/stock', label: 'Залишки', access: 'stock' },
  { path: '/receipts', label: 'Надходження', access: 'receipts' },
  { path: '/issues', label: 'Списання у виробництво', access: 'issues' },
  { path: '/batches', label: 'Виробничі партії', access: 'batches' },
  { path: '/purchase-requests', label: 'Заявки на закупівлю', access: 'purchaseRequests' },
  { path: '/reports', label: 'Звіти', access: 'reports' },
  { path: '/references', label: 'Довідники', access: 'references' },
  { path: '/users', label: 'Користувачі', access: 'users' },
];

const HOME_PATHS = {
  admin: '/stock',
  warehouse: '/stock',
  purchasing: '/purchase-requests',
  technologist: '/issues',
  accountant: '/reports',
  analyst: '/reports',
};

export const hasRole = (user, roles) => Boolean(user && roles.includes(user.role));

export const getHomePath = (user) => HOME_PATHS[user?.role] ?? '/stock';

export const getNavItems = (user) =>
  NAV_ITEMS.filter((item) => hasRole(user, PAGE_ACCESS[item.access]));
