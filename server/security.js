import crypto from 'node:crypto'
import { db, logAudit } from './db.js'

export const SESSION_COOKIE_NAME = process.env.SESSION_COOKIE_NAME || 'gs_admin_sid'
export const SESSION_COOKIE_PATH = process.env.SESSION_COOKIE_PATH || '/api'
export const SESSION_TTL_MS = (Number.parseInt(process.env.SESSION_TTL_MINUTES || '60', 10) || 60) * 60 * 1000
export const IDLE_TIMEOUT_MS = (Number.parseInt(process.env.IDLE_TIMEOUT_MINUTES || '30', 10) || 30) * 60 * 1000
export const MAX_FAILED_ATTEMPTS = 5
export const LOCKOUT_MS = 15 * 60 * 1000

export function isProduction() {
  return process.env.NODE_ENV === 'production'
}

export function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0 && process.env.TRUST_PROXY === 'true') {
    return forwarded.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || req.ip || 'unknown'
}

export function hashToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken)).digest('hex')
}

export function generateSessionToken() {
  return crypto.randomBytes(32).toString('base64url')
}

export function getCookieOptions() {
  const secureEnv = process.env.COOKIE_SECURE
  const secure = secureEnv === 'true' ? true : secureEnv === 'false' ? false : isProduction()
  return {
    httpOnly: true,
    secure,
    sameSite: 'strict',
    path: SESSION_COOKIE_PATH,
    maxAge: SESSION_TTL_MS,
  }
}

export function getClearCookieOptions() {
  const { maxAge: _unused, ...rest } = getCookieOptions()
  return rest
}

export function createSession({ adminId, ipAddress, userAgent }) {
  db.prepare('DELETE FROM sessions WHERE expiresAt <= ?').run(new Date().toISOString())

  const rawToken = generateSessionToken()
  const tokenHash = hashToken(rawToken)
  const now = new Date()
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS)

  db.prepare(`
    INSERT INTO sessions (tokenHash, adminId, ipAddress, userAgent, createdAt, lastActivityAt, expiresAt)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    tokenHash,
    adminId,
    String(ipAddress || 'unknown').slice(0, 64),
    String(userAgent || '').slice(0, 240),
    now.toISOString(),
    now.toISOString(),
    expiresAt.toISOString()
  )

  return { rawToken, expiresAt: expiresAt.toISOString() }
}

export function destroySession(rawToken) {
  if (!rawToken) return null
  const tokenHash = hashToken(rawToken)
  const row = db.prepare('SELECT adminId FROM sessions WHERE tokenHash = ?').get(tokenHash)
  db.prepare('DELETE FROM sessions WHERE tokenHash = ?').run(tokenHash)
  return row?.adminId || null
}

export function requireAuth(req, res, next) {
  const rawToken = req.cookies?.[SESSION_COOKIE_NAME]
  if (!rawToken || typeof rawToken !== 'string') {
    return res.status(401).json({ error: 'Authentication required' })
  }

  const tokenHash = hashToken(rawToken)
  const session = db.prepare(`
    SELECT s.id, s.adminId, s.lastActivityAt, s.expiresAt
    FROM sessions s
    INNER JOIN admins a ON a.adminId = s.adminId
    WHERE s.tokenHash = ?
  `).get(tokenHash)

  if (!session) {
    res.clearCookie(SESSION_COOKIE_NAME, getClearCookieOptions())
    return res.status(401).json({ error: 'Authentication required' })
  }

  const nowMs = Date.now()
  const expiresMs = Date.parse(session.expiresAt)
  const lastActivityMs = Date.parse(session.lastActivityAt)

  if (Number.isNaN(expiresMs) || expiresMs <= nowMs) {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(session.id)
    res.clearCookie(SESSION_COOKIE_NAME, getClearCookieOptions())
    logAudit({ event: 'SESSION_EXPIRED', adminId: session.adminId, ipAddress: getClientIp(req) })
    return res.status(401).json({ error: 'Session expired' })
  }

  if (Number.isNaN(lastActivityMs) || nowMs - lastActivityMs > IDLE_TIMEOUT_MS) {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(session.id)
    res.clearCookie(SESSION_COOKIE_NAME, getClearCookieOptions())
    logAudit({ event: 'SESSION_IDLE_TIMEOUT', adminId: session.adminId, ipAddress: getClientIp(req) })
    return res.status(401).json({ error: 'Session timed out due to inactivity' })
  }

  db.prepare('UPDATE sessions SET lastActivityAt = ? WHERE id = ?').run(
    new Date(nowMs).toISOString(),
    session.id
  )

  req.admin = {
    adminId: session.adminId,
    sessionId: session.id,
    expiresAt: session.expiresAt,
  }
  return next()
}

export function csrfOriginGuard(allowedOrigins) {
  return (req, res, next) => {
    const method = req.method.toUpperCase()
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return next()

    const origin = req.headers.origin
    if (origin && !allowedOrigins.has(origin)) {
      logAudit({ event: 'CSRF_ORIGIN_BLOCKED', ipAddress: getClientIp(req), details: `${method} ${req.originalUrl}` })
      return res.status(403).json({ error: 'Forbidden origin' })
    }
    return next()
  }
}
