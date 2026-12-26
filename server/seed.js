import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { db, logAudit, getDbPath } from './db.js'

const adminId = String(process.env.ADMIN_ID || '').trim()
const adminPassword = String(process.env.ADMIN_PASSWORD || '')
const bcryptRounds = Math.max(12, Number.parseInt(process.env.BCRYPT_COST || '12', 10) || 12)

if (!adminId) {
  console.error('Error: ADMIN_ID must be set in your .env file.')
  process.exit(1)
}

if (adminPassword.length < 8) {
  console.error('Error: ADMIN_PASSWORD must be set in your .env file and be at least 8 characters long.')
  process.exit(1)
}

const passwordHash = await bcrypt.hash(adminPassword, bcryptRounds)
const now = new Date().toISOString()

const existing = db.prepare('SELECT id FROM admins WHERE adminId = ?').get(adminId)

if (existing) {
  db.prepare(`
    UPDATE admins
    SET passwordHash = ?, failedAttempts = 0, lockUntil = NULL, updatedAt = ?
    WHERE adminId = ?
  `).run(passwordHash, now, adminId)
  logAudit({ event: 'ADMIN_SEED_UPDATED', adminId, details: `bcrypt cost ${bcryptRounds}` })
  console.log(`Updated admin account "${adminId}" in ${getDbPath()} (bcrypt cost ${bcryptRounds}).`)
} else {
  db.prepare(`
    INSERT INTO admins (adminId, passwordHash, failedAttempts, lockUntil, createdAt, updatedAt)
    VALUES (?, ?, 0, NULL, ?, ?)
  `).run(adminId, passwordHash, now, now)
  logAudit({ event: 'ADMIN_SEED_CREATED', adminId, details: `bcrypt cost ${bcryptRounds}` })
  console.log(`Seeded admin account "${adminId}" in ${getDbPath()} (bcrypt cost ${bcryptRounds}).`)
}
