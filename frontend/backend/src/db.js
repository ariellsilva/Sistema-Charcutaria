import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Caminho do arquivo SQLite (backend/data/charcutaria.db).
export const DB_PATH =
  process.env.DB_PATH || path.join(__dirname, '..', 'data', 'charcutaria.db');

export function openDb() {
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  return db;
}
