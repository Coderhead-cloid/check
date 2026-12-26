import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { db, logAudit } from './db.js'
import {
  SESSION_COOKIE_NAME,
  IDLE_TIMEOUT_MS,
  MAX_FAILED_ATTEMPTS,
  LOCKOUT_MS,
  getClientIp,
  getCookieOptions,
  getClearCookieOptions,
  createSession,
  destroySession,
  requireAuth,
  csrfOriginGuard,
} from './security.js'

const app = express()
const PORT = Number.parseInt(process.env.API_PORT || process.env.PORT || '4000', 10) || 4000
const ADMIN_BASE_PATH = (process.env.ADMIN_BASE_PATH || '/gs-admin-portal').replace(/\/+$/, '') || '/gs-admin-portal'

if (process.env.TRUST_PROXY === 'true') {
  app.set('trust proxy', 1)
}

app.disable('x-powered-by')

// Security headers (strict CSP, HSTS in production, X-Frame-Options: DENY, nosniff)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'none'"],
      },
    },
    hsts: process.env.NODE_ENV === 'production' ? { maxAge: 31536000, includeSubDomains: true, preload: true } : false,
    frameguard: { action: 'deny' },
    noSniff: true,
    referrerPolicy: { policy: 'no-referrer' },
  })
)

const defaultOrigins = [
  'https://gswebit.com',
  'https://www.gswebit.com',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
]

const configuredOrigins = String(process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins])

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) return callback(null, true)
      return callback(null, false)
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  })
)

app.use(cookieParser())
app.use(express.json({ limit: '64kb' }))
app.use('/api', csrfOriginGuard(allowedOrigins))

app.use('/api', (_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  res.setHeader('Cache-Control', 'no-store, private')
  next()
})

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 240,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
})
app.use('/api', apiLimiter)

// Strict brute-force rate limit: max 5 failed login attempts per 15 min per IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => getClientIp(req),
  handler: (req, res) => {
    logAudit({
      event: 'LOGIN_RATE_LIMITED',
      ipAddress: getClientIp(req),
      details: 'IP exceeded 5 failed login attempts in 15 minutes',
    })
    return res.status(429).json({ error: 'Too many failed attempts. Please try again in 15 minutes.' })
  },
})

const GENERIC_AUTH_ERROR = 'Invalid Admin ID or password'
const DUMMY_PASSWORD_HASH = await bcrypt.hash('gswebit-timing-equalizer-never-matches-000', 12)

const PROJECT_TYPES = [
  'Starter Website',
  'Basic Website',
  'Custom Web App',
  'WordPress',
  'SEO/Maintenance',
]

const BUSINESS_CATEGORIES = [
  'Café',
  'Local Shop',
  'Coaching',
  'Agency',
  'E-commerce',
  'Other',
]

const REACH_OUT_PLATFORMS = [
  'Instagram DM',
  'Cold Call',
  'Email',
  'WhatsApp',
  'Website Form',
  'LinkedIn',
  'Walk-in',
]

const sanitizeText = (val) =>
  String(val ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()

const loginSchema = z.object({
  adminId: z.string().trim().min(1).max(120),
  password: z.string().min(1).max(256),
})

const leadSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, 'Name must be at least 2 characters').max(120, 'Name is too long')),
  projectType: z.enum(PROJECT_TYPES, { message: 'Select a valid project type' }),
  number: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(7, 'Enter a valid phone or WhatsApp number')
        .max(24, 'Phone number is too long')
        .regex(/^[+\d][\d\s\-()]{6,23}$/, 'Enter a valid phone or WhatsApp number')
    ),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Enter a valid email address')
    .max(160, 'Email is too long'),
  businessCategory: z.enum(BUSINESS_CATEGORIES, { message: 'Select a valid business category' }),
  quotation: z.preprocess(
    (v) => (v === '' || v === null || v === undefined ? 0 : Number(v)),
    z
      .number({ message: 'Quotation must be a valid number' })
      .finite('Quotation must be a valid number')
      .min(0, 'Quotation cannot be negative')
      .max(100_000_000, 'Quotation exceeds maximum allowed value')
  ),
  reachOutPlatform: z.enum(REACH_OUT_PLATFORMS, { message: 'Select a valid reach-out platform' }),
  referred: z
    .string()
    .optional()
    .transform((v) => sanitizeText(v) || 'None / Direct')
    .pipe(z.string().max(120, 'Referred field is too long')),
})

const leadsQuerySchema = z.object({
  search: z.string().optional().transform((v) => sanitizeText(v || '').slice(0, 120)),
  projectType: z.string().optional().transform((v) => sanitizeText(v || '')),
  businessCategory: z.string().optional().transform((v) => sanitizeText(v || '')),
  reachOutPlatform: z.string().optional().transform((v) => sanitizeText(v || '')),
})

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/* -------------------------------------------------------------------------- */
/* Admin Authentication Routes                                                 */
/* -------------------------------------------------------------------------- */

app.post('/api/admin/login', loginLimiter, async (req, res, next) => {
  try {
    const ip = getClientIp(req)
    const parsed = loginSchema.safeParse(req.body)
    if (!parsed.success) {
      logAudit({ event: 'LOGIN_FAILED_VALIDATION', ipAddress: ip })
      return res.status(401).json({ error: GENERIC_AUTH_ERROR })
    }

    const { adminId, password } = parsed.data
    const admin = db.prepare(`
      SELECT id, adminId, passwordHash, failedAttempts, lockUntil
      FROM admins
      WHERE adminId = ?
    `).get(adminId)

    const nowMs = Date.now()

    if (!admin) {
      await bcrypt.compare(password, DUMMY_PASSWORD_HASH)
      logAudit({ event: 'LOGIN_FAILED', adminId, ipAddress: ip, details: 'Unknown adminId' })
      return res.status(401).json({ error: GENERIC_AUTH_ERROR })
    }

    if (admin.lockUntil && Date.parse(admin.lockUntil) > nowMs) {
      await bcrypt.compare(password, DUMMY_PASSWORD_HASH)
      logAudit({ event: 'LOGIN_BLOCKED_LOCKED', adminId: admin.adminId, ipAddress: ip })
      return res.status(429).json({ error: 'Account temporarily locked. Please try again later.' })
    }

    if (admin.failedAttempts > 0) {
      const delayMs = Math.min(2000, 150 * Math.pow(2, admin.failedAttempts - 1))
      await sleep(delayMs)
    }

    const passwordValid = await bcrypt.compare(password, admin.passwordHash)

    if (!passwordValid) {
      const nextAttempts = admin.failedAttempts + 1
      const shouldLock = nextAttempts >= MAX_FAILED_ATTEMPTS
      const lockUntil = shouldLock ? new Date(nowMs + LOCKOUT_MS).toISOString() : null

      db.prepare(`
        UPDATE admins
        SET failedAttempts = ?, lockUntil = ?, updatedAt = ?
        WHERE id = ?
      `).run(nextAttempts, lockUntil, new Date(nowMs).toISOString(), admin.id)

      logAudit({
        event: shouldLock ? 'ACCOUNT_LOCKED' : 'LOGIN_FAILED',
        adminId: admin.adminId,
        ipAddress: ip,
        details: shouldLock ? `Locked after ${nextAttempts} failed attempts` : `Failed attempt ${nextAttempts}`,
      })

      return res.status(401).json({ error: GENERIC_AUTH_ERROR })
    }

    db.prepare(`
      UPDATE admins
      SET failedAttempts = 0, lockUntil = NULL, updatedAt = ?
      WHERE id = ?
    `).run(new Date(nowMs).toISOString(), admin.id)

    // Regenerate session token on every successful login
    const previousToken = req.cookies?.[SESSION_COOKIE_NAME]
    if (previousToken) destroySession(previousToken)

    const { rawToken, expiresAt } = createSession({
      adminId: admin.adminId,
      ipAddress: ip,
      userAgent: req.headers['user-agent'],
    })

    res.cookie(SESSION_COOKIE_NAME, rawToken, getCookieOptions())
    logAudit({ event: 'LOGIN_SUCCESS', adminId: admin.adminId, ipAddress: ip })

    return res.status(200).json({
      authenticated: true,
      admin: { adminId: admin.adminId },
      expiresAt,
      idleTimeoutMs: IDLE_TIMEOUT_MS,
    })
  } catch (err) {
    return next(err)
  }
})

app.post('/api/admin/logout', (req, res) => {
  const rawToken = req.cookies?.[SESSION_COOKIE_NAME]
  const adminId = destroySession(rawToken)
  res.clearCookie(SESSION_COOKIE_NAME, getClearCookieOptions())
  logAudit({ event: 'LOGOUT', adminId, ipAddress: getClientIp(req) })
  return res.status(200).json({ ok: true })
})

app.get('/api/admin/me', (req, res) => {
  const rawToken = req.cookies?.[SESSION_COOKIE_NAME]
  if (!rawToken || typeof rawToken !== 'string') {
    return res.status(200).json({ authenticated: false })
  }

  let responded = false
  const mockRes = {
    clearCookie: (...args) => res.clearCookie(...args),
    status: () => ({
      json: () => {
        responded = true
        return res.status(200).json({ authenticated: false })
      },
    }),
  }

  return requireAuth(req, mockRes, () => {
    if (responded) return
    return res.status(200).json({
      authenticated: true,
      admin: { adminId: req.admin.adminId },
      expiresAt: req.admin.expiresAt,
      idleTimeoutMs: IDLE_TIMEOUT_MS,
    })
  })
})

/* -------------------------------------------------------------------------- */
/* Protected Leads CRUD Routes (Deny-by-Default via requireAuth)               */
/* -------------------------------------------------------------------------- */

app.get('/api/leads', requireAuth, (req, res) => {
  const parsed = leadsQuerySchema.safeParse(req.query)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid query parameters' })
  }

  const { search, projectType, businessCategory, reachOutPlatform } = parsed.data
  const clauses = []
  const params = []

  if (search) {
    const pattern = `%${search.toLowerCase()}%`
    clauses.push('(LOWER(name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(number) LIKE ?)')
    params.push(pattern, pattern, pattern)
  }
  if (projectType && PROJECT_TYPES.includes(projectType)) {
    clauses.push('projectType = ?')
    params.push(projectType)
  }
  if (businessCategory && BUSINESS_CATEGORIES.includes(businessCategory)) {
    clauses.push('businessCategory = ?')
    params.push(businessCategory)
  }
  if (reachOutPlatform && REACH_OUT_PLATFORMS.includes(reachOutPlatform)) {
    clauses.push('reachOutPlatform = ?')
    params.push(reachOutPlatform)
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : ''
  const leads = db.prepare(`SELECT * FROM leads ${whereSql} ORDER BY createdAt DESC, id DESC`).all(...params)

  const summary = db
    .prepare('SELECT COUNT(*) AS totalLeads, COALESCE(SUM(quotation), 0) AS totalQuotedValue FROM leads')
    .get()

  return res.status(200).json({
    leads,
    summary: {
      totalLeads: Number(summary?.totalLeads || 0),
      totalQuotedValue: Number(summary?.totalQuotedValue || 0),
    },
  })
})

app.post('/api/leads', requireAuth, (req, res) => {
  const parsed = leadSchema.safeParse(req.body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return res.status(400).json({
      error: firstIssue?.message || 'Invalid lead payload',
      fieldErrors: Object.fromEntries(parsed.error.issues.map((i) => [i.path[0], i.message])),
    })
  }

  const d = parsed.data
  const now = new Date().toISOString()

  const info = db
    .prepare(`
      INSERT INTO leads (
        name, projectType, number, email, businessCategory,
        quotation, reachOutPlatform, referred, createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      d.name,
      d.projectType,
      d.number,
      d.email,
      d.businessCategory,
      d.quotation,
      d.reachOutPlatform,
      d.referred,
      now,
      now
    )

  const created = db.prepare('SELECT * FROM leads WHERE id = ?').get(info.lastInsertRowid)
  logAudit({
    event: 'LEAD_CREATED',
    adminId: req.admin.adminId,
    targetId: created.id,
    ipAddress: getClientIp(req),
    details: `Created lead "${created.name}"`,
  })

  return res.status(201).json({ lead: created })
})

app.put('/api/leads/:id', requireAuth, (req, res) => {
  const id = Number.parseInt(req.params.id, 10)
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid lead ID' })
  }

  const existing = db.prepare('SELECT id FROM leads WHERE id = ?').get(id)
  if (!existing) {
    return res.status(404).json({ error: 'Lead not found' })
  }

  const parsed = leadSchema.safeParse(req.body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return res.status(400).json({
      error: firstIssue?.message || 'Invalid lead payload',
      fieldErrors: Object.fromEntries(parsed.error.issues.map((i) => [i.path[0], i.message])),
    })
  }

  const d = parsed.data
  const now = new Date().toISOString()

  db.prepare(`
    UPDATE leads
    SET name = ?, projectType = ?, number = ?, email = ?,
        businessCategory = ?, quotation = ?, reachOutPlatform = ?,
        referred = ?, updatedAt = ?
    WHERE id = ?
  `).run(
    d.name,
    d.projectType,
    d.number,
    d.email,
    d.businessCategory,
    d.quotation,
    d.reachOutPlatform,
    d.referred,
    now,
    id
  )

  const updated = db.prepare('SELECT * FROM leads WHERE id = ?').get(id)
  logAudit({
    event: 'LEAD_UPDATED',
    adminId: req.admin.adminId,
    targetId: id,
    ipAddress: getClientIp(req),
    details: `Updated lead "${updated.name}"`,
  })

  return res.status(200).json({ lead: updated })
})

app.delete('/api/leads/:id', requireAuth, (req, res) => {
  const id = Number.parseInt(req.params.id, 10)
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid lead ID' })
  }

  const existing = db.prepare('SELECT id, name FROM leads WHERE id = ?').get(id)
  if (!existing) {
    return res.status(404).json({ error: 'Lead not found' })
  }

  db.prepare('DELETE FROM leads WHERE id = ?').run(id)
  logAudit({
    event: 'LEAD_DELETED',
    adminId: req.admin.adminId,
    targetId: id,
    ipAddress: getClientIp(req),
    details: `Deleted lead "${existing.name}"`,
  })

  return res.status(200).json({ deleted: true, id })
})

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON payload' })
  }
  console.error('[SERVER_ERROR]', err?.message || 'Unknown error')
  return res.status(500).json({ error: 'An unexpected error occurred' })
})

app.listen(PORT, () => {
  console.log(`GS Web IT isolated admin API running on http://localhost:${PORT}`)
  console.log(`Admin portal path: ${ADMIN_BASE_PATH}`)
})
