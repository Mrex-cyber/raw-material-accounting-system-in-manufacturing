import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const config = {
  port: Number(process.env.PORT) || 4000,
  jwtSecret: process.env.JWT_SECRET || 'rmas-dev-secret',
  jwtExpiresIn: '8h',
  dbPath: process.env.DB_PATH || path.join(backendDir, 'data', 'rmas.db'),
  demoPassword: 'password123',
};
