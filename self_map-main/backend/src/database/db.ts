/**
 * Database Connection and Initialization
 */

import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { schemaSQL } from './schema';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'club-recruitment.db');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

let db: Database.Database | null = null;

export function getDatabase(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initializeDatabase(db);
  }
  return db;
}

function initializeDatabase(database: Database.Database): void {
  try {
    // Check if tables exist
    const tableExists = database
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='users'")
      .get();

    if (!tableExists) {
      console.log('Initializing database schema...');
      database.exec(schemaSQL);
      console.log('Database schema initialized successfully');
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

export function closeDatabase(): void {
  if (db) {
    db.close();
    db = null;
  }
}

export function resetDatabase(): void {
  if (db) {
    db.close();
  }
  if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
  }
  db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  initializeDatabase(db);
  console.log('Database reset successfully');
}

// Transaction helper
export function transaction<T>(fn: (db: Database.Database) => T): T {
  const database = getDatabase();
  const tx = database.transaction(fn);
  return tx(database);
}

// Query helpers
export const queryHelpers = {
  all: <T = any>(sql: string, params: any[] = []): T[] => {
    return getDatabase().prepare(sql).all(...params) as T[];
  },

  get: <T = any>(sql: string, params: any[] = []): T | undefined => {
    return getDatabase().prepare(sql).get(...params) as T | undefined;
  },

  run: (sql: string, params: any[] = []): Database.RunResult => {
    return getDatabase().prepare(sql).run(...params);
  },

  exec: (sql: string): void => {
    return getDatabase().exec(sql);
  },

  // JSON helpers
  jsonGet: (value: any): string => {
    return JSON.stringify(value);
  },

  jsonParse: <T = any>(value: string | null | undefined): T | null => {
    if (!value) return null;
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  },
};

export default db;
