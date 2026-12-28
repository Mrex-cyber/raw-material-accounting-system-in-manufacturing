import express from 'express';
import { config } from './config.js';
import { authenticate } from './middleware/auth.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import authRouter from './routes/auth.js';
import batchesRouter from './routes/batches.js';
import issuesRouter from './routes/issues.js';
import materialsRouter from './routes/materials.js';
import purchaseRequestsRouter from './routes/purchaseRequests.js';
import receiptsRouter from './routes/receipts.js';
import reportsRouter from './routes/reports.js';
import stockRouter from './routes/stock.js';
import usersRouter from './routes/users.js';
import warehousesRouter from './routes/warehouses.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRouter);
app.use('/api/materials', authenticate, materialsRouter);
app.use('/api/warehouses', authenticate, warehousesRouter);
app.use('/api/batches', authenticate, batchesRouter);
app.use('/api/receipts', authenticate, receiptsRouter);
app.use('/api/issues', authenticate, issuesRouter);
app.use('/api/stock', authenticate, stockRouter);
app.use('/api/reports', authenticate, reportsRouter);
app.use('/api/purchase-requests', authenticate, purchaseRequestsRouter);
app.use('/api/users', authenticate, usersRouter);
app.use('/api', notFound);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`RMAS API: http://localhost:${config.port}/api`);
});
