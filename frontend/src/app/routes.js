import { BatchesPage } from '../features/batches/page/BatchesPage';
import { IssuesPage } from '../features/issues/page/IssuesPage';
import { PurchaseRequestsPage } from '../features/purchaseRequests/page/PurchaseRequestsPage';
import { ReceiptsPage } from '../features/receipts/page/ReceiptsPage';
import { ReferencesPage } from '../features/references/page/ReferencesPage';
import { ReportsPage } from '../features/reports/page/ReportsPage';
import { StockPage } from '../features/stock/page/StockPage';
import { UsersPage } from '../features/users/page/UsersPage';

export const APP_ROUTES = [
  { path: '/stock', access: 'stock', Page: StockPage },
  { path: '/receipts', access: 'receipts', Page: ReceiptsPage },
  { path: '/issues', access: 'issues', Page: IssuesPage },
  { path: '/batches', access: 'batches', Page: BatchesPage },
  { path: '/purchase-requests', access: 'purchaseRequests', Page: PurchaseRequestsPage },
  { path: '/reports', access: 'reports', Page: ReportsPage },
  { path: '/references', access: 'references', Page: ReferencesPage },
  { path: '/users', access: 'users', Page: UsersPage },
];
