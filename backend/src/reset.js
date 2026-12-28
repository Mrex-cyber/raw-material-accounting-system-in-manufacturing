import fs from 'node:fs';
import { config } from './config.js';

['', '-wal', '-shm'].forEach((suffix) => fs.rmSync(`${config.dbPath}${suffix}`, { force: true }));

const { db } = await import('./db.js');
const { count } = db.prepare('SELECT COUNT(*) AS count FROM stock_movements').get();

console.log(`База даних перестворена: ${config.dbPath} (рухів сировини: ${count})`);
db.close();
