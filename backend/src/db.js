import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { config } from './config.js';
import { schema } from './schema.js';
import { seedDatabase } from './seed.js';

fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });

export const db = new Database(config.dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(schema);

const { count } = db.prepare('SELECT COUNT(*) AS count FROM users').get();

if (count === 0) {
  seedDatabase(db);
}
