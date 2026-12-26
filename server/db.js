import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const defaultDbPath = path.join(__dirname, 'data', 'gswebit-admin.sqlite')

const resolvedDbPath = process.env.DATABASE_PATH
  ? path.resolve(process.env.DATABASE_PATH)
  : defaultDbPath

fs.mkdirSync(path.dirname(resolvedDbPath), { recursive: true })

export const db = new DatabaseSync(resolvedDbPath)

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    adminId TEXT NOT NULL UNIQUE,
    passwordHash TEXT NOT NULL,
    failedAttempts INTEGER NOT NULL DEFAULT 0,
    lockUntil TEXT,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    projectType TEXT NOT NULL,
    number TEXT NOT NULL,
    email TEXT NOT NULL,
    businessCategory TEXT NOT NULL,
    quotation REAL NOT NULL DEFAULT 0,
    reachOutPlatform TEXT NOT NULL,
    referred TEXT NOT NULL DEFAULT 'None / Direct',
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tokenHash TEXT NOT NULL UNIQUE,
    adminId TEXT NOT NULL,
    ipAddress TEXT,
    userAgent TEXT,
    createdAt TEXT NOT NULL,
    lastActivityAt TEXT NOT NULL,
    expiresAt TEXT NOT NULL,
    FOREIGN KEY (adminId) REFERENCES admins(adminId) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event TEXT NOT NULL,
    adminId TEXT,
    targetId TEXT,
    ipAddress TEXT,
    details TEXT,
    createdAt TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_leads_createdAt ON leads(createdAt DESC);
  CREATE INDEX IF NOT EXISTS idx_sessions_adminId ON sessions(adminId);
  CREATE INDEX IF NOT EXISTS idx_sessions_expiresAt ON sessions(expiresAt);
  CREATE INDEX IF NOT EXISTS idx_audit_logs_createdAt ON audit_logs(createdAt DESC);
`)

export function logAudit({ event, adminId = null, targetId = null, ipAddress = null, details = null }) {
  try {
    db.prepare(`
      INSERT INTO audit_logs (event, adminId, targetId, ipAddress, details, createdAt)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      String(event),
      adminId ? String(adminId).slice(0, 120) : null,
      targetId !== null && targetId !== undefined ? String(targetId).slice(0, 120) : null,
      ipAddress ? String(ipAddress).slice(0, 64) : null,
      details ? String(details).slice(0, 500) : null,
      new Date().toISOString()
    )
  } catch (err) {
    console.error('[AUDIT_LOG_ERROR]', err.message)
  }
}

export function getDbPath() {
  return resolvedDbPath
}
