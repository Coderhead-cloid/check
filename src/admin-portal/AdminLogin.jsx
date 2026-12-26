import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { ADMIN_LEADS_PATH, useAdminNoIndex } from './config'

export default function AdminLogin() {
  useAdminNoIndex('Admin Portal — GS Web IT')
  const navigate = useNavigate()

  const [adminId, setAdminId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    fetch('/api/admin/me', { credentials: 'include', cache: 'no-store' })
      .then(async (res) => {
        if (!active || !res.ok) return
        const data = await res.json().catch(() => ({}))
        if (active && data.authenticated) navigate(ADMIN_LEADS_PATH, { replace: true })
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!adminId.trim() || !password) {
      setError('Invalid Admin ID or password')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: adminId.trim(), password }),
      })

      const contentType = res.headers.get('content-type') || ''
      const isJson = contentType.includes('application/json')
      const data = isJson ? await res.json().catch(() => ({})) : {}

      if (!res.ok) {
        if (res.status === 404 && !isJson) {
          setError('Backend API is not deployed on this host (/api/admin/login returned 404).')
        } else if (res.status >= 500) {
          setError('Cannot connect to the API server. Start it with "npm run dev:server".')
        } else {
          setError(data.error || 'Invalid Admin ID or password')
        }
        setSubmitting(false)
        return
      }

      navigate(ADMIN_LEADS_PATH, { replace: true })
    } catch {
      setError('Cannot reach the authentication server. Start it with "npm run dev:server".')
      setSubmitting(false)
    }
  }

  return (
    <div className="gs-admin-login-page">
      <div className="gs-admin-login-card">
        <div className="gs-admin-login-header">
          <div className="gs-admin-logo-box">
            <img src="/assets/logo-full.webp" alt="GS Web IT" />
          </div>
          <span className="gs-admin-badge">
            <ShieldCheck size={13} />
            Restricted Access
          </span>
          <h1 className="gs-admin-login-title">Admin Portal</h1>
          <p className="gs-admin-login-sub">Sign in to manage GS Web IT leads.</p>
        </div>

        {error && (
          <div role="alert" className="gs-admin-alert" style={{ marginBottom: 16 }}>
            <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off" className="gs-admin-form">
          <div className="gs-admin-field">
            <label htmlFor="gs-admin-id" className="gs-admin-label">
              Admin ID
            </label>
            <input
              id="gs-admin-id"
              name="adminId"
              type="text"
              required
              autoComplete="off"
              spellCheck={false}
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              placeholder="Enter Admin ID"
              className="gs-admin-input"
            />
          </div>

          <div className="gs-admin-field">
            <label htmlFor="gs-admin-password" className="gs-admin-label">
              Password
            </label>
            <div className="gs-admin-input-wrap">
              <input
                id="gs-admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="gs-admin-input gs-admin-input-pw"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="gs-admin-pw-toggle"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={submitting} className="gs-admin-btn gs-admin-btn-primary" style={{ marginTop: 4, width: '100%' }}>
            <Lock size={15} />
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="gs-admin-login-note">
          Protected by HttpOnly cookies, brute-force lockout &amp; audit logging.
        </p>
      </div>
    </div>
  )
}
