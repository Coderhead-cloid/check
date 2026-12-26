import { useEffect } from 'react'

const rawPath = String(import.meta.env.VITE_ADMIN_PATH || '/gs-admin-portal').trim()
export const ADMIN_BASE_PATH = rawPath.replace(/\/+$/, '') || '/gs-admin-portal'
export const ADMIN_LOGIN_PATH = `${ADMIN_BASE_PATH}/login`
export const ADMIN_LEADS_PATH = `${ADMIN_BASE_PATH}/leads`

export const PROJECT_TYPES = [
  'Starter Website',
  'Basic Website',
  'Custom Web App',
  'WordPress',
  'SEO/Maintenance',
]

export const BUSINESS_CATEGORIES = [
  'Café',
  'Local Shop',
  'Coaching',
  'Agency',
  'E-commerce',
  'Other',
]

export const REACH_OUT_PLATFORMS = [
  'Instagram DM',
  'Cold Call',
  'Email',
  'WhatsApp',
  'Website Form',
  'LinkedIn',
  'Walk-in',
]

export function formatInr(amount) {
  const num = Number(amount || 0)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(num) ? num : 0)
}

export function useAdminNoIndex(pageTitle) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = pageTitle

    let meta = document.querySelector('meta[name="robots"]')
    const created = !meta
    const prevContent = meta?.getAttribute('content') || ''

    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'robots')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'noindex, nofollow, noarchive')

    return () => {
      document.title = prevTitle
      if (created && meta.parentNode) {
        meta.parentNode.removeChild(meta)
      } else if (meta) {
        if (prevContent) meta.setAttribute('content', prevContent)
        else meta.removeAttribute('content')
      }
    }
  }, [pageTitle])
}
