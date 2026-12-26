import React, { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { ADMIN_BASE_PATH, ADMIN_LOGIN_PATH, ADMIN_LEADS_PATH } from './config'
import AdminLogin from './AdminLogin'
import AdminLeads from './AdminLeads'
import './admin.css'

function ProtectedLeads() {
  const location = useLocation()
  const [status, setStatus] = useState('checking')
  const [session, setSession] = useState(null)

  useEffect(() => {
    let active = true
    fetch('/api/admin/me', {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
    })
      .then(async (res) => {
        if (!active) return
        if (res.ok) {
          const data = await res.json()
          if (data.authenticated) {
            setSession(data)
            setStatus('authed')
          } else {
            setStatus('unauthed')
          }
        } else {
          setStatus('unauthed')
        }
      })
      .catch(() => {
        if (active) setStatus('unauthed')
      })

    return () => {
      active = false
    }
  }, [location.pathname])

  if (status === 'checking') {
    return (
      <div className="gs-admin-checking">
        <div className="gs-admin-checking-card">
          <ShieldCheck size={24} color="#1f4fd1" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Verifying secure session…</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>Checking HttpOnly authentication cookie</div>
          </div>
        </div>
      </div>
    )
  }

  if (status !== 'authed') {
    return <Navigate to={ADMIN_LOGIN_PATH} replace />
  }

  return <AdminLeads initialSession={session} />
}

export default function AdminApp() {
  const { pathname } = useLocation()
  const clean = pathname.replace(/\/+$/, '') || ADMIN_BASE_PATH

  let content
  if (clean === ADMIN_LOGIN_PATH) {
    content = <AdminLogin />
  } else if (clean === ADMIN_LEADS_PATH) {
    content = <ProtectedLeads />
  } else {
    content = <Navigate to={ADMIN_LOGIN_PATH} replace />
  }

  return <div className="gs-admin-root">{content}</div>
}
