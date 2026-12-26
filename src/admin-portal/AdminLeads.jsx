import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plus,
  Search,
  LogOut,
  Pencil,
  Trash2,
  X,
  Users,
  IndianRupee,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react'
import {
  ADMIN_LOGIN_PATH,
  PROJECT_TYPES,
  BUSINESS_CATEGORIES,
  REACH_OUT_PLATFORMS,
  formatInr,
  useAdminNoIndex,
} from './config'

const EMPTY_LEAD = {
  name: '',
  projectType: PROJECT_TYPES[0],
  number: '',
  email: '',
  businessCategory: BUSINESS_CATEGORIES[0],
  quotation: '',
  reachOutPlatform: REACH_OUT_PLATFORMS[0],
  referred: 'None / Direct',
}

const DEFAULT_IDLE_TIMEOUT_MS = 30 * 60 * 1000

export default function AdminLeads({ initialSession }) {
  useAdminNoIndex('Leads Dashboard — GS Web IT Admin')
  const navigate = useNavigate()

  const adminId = initialSession?.admin?.adminId || 'Admin'
  const idleTimeoutMs = initialSession?.idleTimeoutMs || DEFAULT_IDLE_TIMEOUT_MS

  const [leads, setLeads] = useState([])
  const [summary, setSummary] = useState({ totalLeads: 0, totalQuotedValue: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  const [search, setSearch] = useState('')
  const [filterProjectType, setFilterProjectType] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [filterPlatform, setFilterPlatform] = useState('')

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingLead, setEditingLead] = useState(null)
  const [formData, setFormData] = useState(EMPTY_LEAD)
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const idleTimerRef = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }, [])

  const handleLogout = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' })
    } catch {
      // Redirect even on network hiccup
    }
    navigate(ADMIN_LOGIN_PATH, { replace: true })
  }, [navigate])

  useEffect(() => {
    const resetTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      idleTimerRef.current = setTimeout(() => {
        handleLogout()
      }, idleTimeoutMs)
    }

    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart']
    events.forEach((evt) => window.addEventListener(evt, resetTimer, { passive: true }))
    resetTimer()

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      events.forEach((evt) => window.removeEventListener(evt, resetTimer))
    }
  }, [handleLogout, idleTimeoutMs])

  const fetchLeads = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams()
      if (search.trim()) params.set('search', search.trim())
      if (filterProjectType) params.set('projectType', filterProjectType)
      if (filterCategory) params.set('businessCategory', filterCategory)
      if (filterPlatform) params.set('reachOutPlatform', filterPlatform)

      const qs = params.toString()
      const res = await fetch(`/api/leads${qs ? `?${qs}` : ''}`, {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      })

      if (res.status === 401) {
        navigate(ADMIN_LOGIN_PATH, { replace: true })
        return
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed to load leads')
        return
      }

      const data = await res.json()
      setLeads(Array.isArray(data.leads) ? data.leads : [])
      setSummary(data.summary || { totalLeads: 0, totalQuotedValue: 0 })
    } catch {
      setError('Cannot connect to the API server. Make sure "npm run dev:server" is running.')
    } finally {
      setLoading(false)
    }
  }, [search, filterProjectType, filterCategory, filterPlatform, navigate])

  useEffect(() => {
    const t = setTimeout(fetchLeads, 180)
    return () => clearTimeout(t)
  }, [fetchLeads])

  const hasFilters = useMemo(
    () => Boolean(search.trim() || filterProjectType || filterCategory || filterPlatform),
    [search, filterProjectType, filterCategory, filterPlatform]
  )

  const clearFilters = () => {
    setSearch('')
    setFilterProjectType('')
    setFilterCategory('')
    setFilterPlatform('')
  }

  const openAddDrawer = () => {
    setEditingLead(null)
    setFormData(EMPTY_LEAD)
    setFormError('')
    setFieldErrors({})
    setDrawerOpen(true)
  }

  const openEditDrawer = (lead) => {
    setEditingLead(lead)
    setFormData({
      name: lead.name || '',
      projectType: lead.projectType || PROJECT_TYPES[0],
      number: lead.number || '',
      email: lead.email || '',
      businessCategory: lead.businessCategory || BUSINESS_CATEGORIES[0],
      quotation: lead.quotation !== undefined && lead.quotation !== null ? String(lead.quotation) : '',
      reachOutPlatform: lead.reachOutPlatform || REACH_OUT_PLATFORMS[0],
      referred: lead.referred || 'None / Direct',
    })
    setFormError('')
    setFieldErrors({})
    setDrawerOpen(true)
  }

  const closeDrawer = () => {
    if (!saving) {
      setDrawerOpen(false)
      setEditingLead(null)
    }
  }

  const validateClient = () => {
    const errs = {}
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters'
    }
    if (!/^[+\d][\d\s\-()]{6,23}$/.test(formData.number.trim())) {
      errs.number = 'Enter a valid phone or WhatsApp number'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Enter a valid email address'
    }
    const q = Number(formData.quotation === '' ? 0 : formData.quotation)
    if (!Number.isFinite(q) || q < 0) {
      errs.quotation = 'Quotation must be a non-negative number'
    }
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setFormError('')
    if (!validateClient()) return

    setSaving(true)
    try {
      const payload = {
        name: formData.name.trim(),
        projectType: formData.projectType,
        number: formData.number.trim(),
        email: formData.email.trim(),
        businessCategory: formData.businessCategory,
        quotation: formData.quotation === '' ? 0 : Number(formData.quotation),
        reachOutPlatform: formData.reachOutPlatform,
        referred: formData.referred.trim() || 'None / Direct',
      }

      const url = editingLead ? `/api/leads/${editingLead.id}` : '/api/leads'
      const method = editingLead ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.status === 401) {
        navigate(ADMIN_LOGIN_PATH, { replace: true })
        return
      }

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setFormError(data.error || 'Could not save lead')
        if (data.fieldErrors) setFieldErrors(data.fieldErrors)
        setSaving(false)
        return
      }

      setDrawerOpen(false)
      setEditingLead(null)
      showToast(editingLead ? 'Lead updated' : 'New lead added')
      await fetchLeads()
    } catch {
      setFormError('Network error while saving lead')
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/leads/${deleteTarget.id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (res.status === 401) {
        navigate(ADMIN_LOGIN_PATH, { replace: true })
        return
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed to delete lead')
      } else {
        showToast(`Deleted "${deleteTarget.name}"`)
        await fetchLeads()
      }
    } catch {
      setError('Network error while deleting lead')
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="gs-admin-shell">
      <header className="gs-admin-topbar">
        <div className="gs-admin-brand">
          <img src="/assets/logo-full.webp" alt="GS Web IT" />
          <div>
            <h1 className="gs-admin-brand-title">
              Leads Dashboard
              <span className="gs-admin-badge">
                <ShieldCheck size={12} />
                Admin
              </span>
            </h1>
            <p className="gs-admin-brand-sub">Signed in as <strong>{adminId}</strong></p>
          </div>
        </div>

        <button type="button" onClick={handleLogout} className="gs-admin-btn gs-admin-btn-dark">
          <LogOut size={15} />
          Logout
        </button>
      </header>

      <section className="gs-admin-summary-grid">
        <div className="gs-admin-stat-card">
          <div>
            <p className="gs-admin-stat-label">Total Leads</p>
            <p className="gs-admin-stat-value">{summary.totalLeads}</p>
            <p className="gs-admin-stat-hint">
              {hasFilters ? `Showing ${leads.length} filtered` : 'All tracked agency leads'}
            </p>
          </div>
          <div className="gs-admin-stat-icon gs-admin-stat-icon-blue">
            <Users size={24} />
          </div>
        </div>

        <div className="gs-admin-stat-card">
          <div>
            <p className="gs-admin-stat-label">Total Quoted Value (₹)</p>
            <p className="gs-admin-stat-value">{formatInr(summary.totalQuotedValue)}</p>
            <p className="gs-admin-stat-hint">Combined quotations across all leads</p>
          </div>
          <div className="gs-admin-stat-icon gs-admin-stat-icon-green">
            <IndianRupee size={24} />
          </div>
        </div>
      </section>

      <section className="gs-admin-controls">
        <div className="gs-admin-search-wrap">
          <Search size={16} className="gs-admin-search-icon" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Name, Email, or Number…"
            className="gs-admin-input gs-admin-search-input"
          />
        </div>

        <div className="gs-admin-filters">
          <select
            aria-label="Filter by Project Type"
            value={filterProjectType}
            onChange={(e) => setFilterProjectType(e.target.value)}
            className="gs-admin-select"
          >
            <option value="">All Project Types</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <select
            aria-label="Filter by Business Category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="gs-admin-select"
          >
            <option value="">All Categories</option>
            {BUSINESS_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            aria-label="Filter by Reach-out Platform"
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="gs-admin-select"
          >
            <option value="">All Platforms</option>
            {REACH_OUT_PLATFORMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <button type="button" onClick={clearFilters} className="gs-admin-btn gs-admin-btn-outline">
            <RotateCcw size={14} />
            Reset
          </button>
        )}

        <button type="button" onClick={openAddDrawer} className="gs-admin-btn gs-admin-btn-primary">
          <Plus size={16} />
          Add Lead
        </button>
      </section>

      {error && (
        <div role="alert" className="gs-admin-alert" style={{ marginBottom: 18 }}>
          <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <section className="gs-admin-table-card">
        <div className="gs-admin-table-scroll">
          <table className="gs-admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Project Type</th>
                <th>Number</th>
                <th>Email</th>
                <th>Business Category</th>
                <th>Quotation</th>
                <th>Reach-out Platform</th>
                <th>Referred</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9}>
                    <div className="gs-admin-empty">Loading leads…</div>
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={9}>
                    <div className="gs-admin-empty">
                      <strong>{hasFilters ? 'No matching leads found' : 'No leads added yet'}</strong>
                      {hasFilters ? 'Try clearing your search or filters.' : 'Click "Add Lead" to record your first lead.'}
                    </div>
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="gs-admin-td-name">{lead.name}</td>
                    <td>
                      <span className="gs-admin-pill">{lead.projectType}</span>
                    </td>
                    <td>
                      <a className="gs-admin-link" href={`tel:${lead.number.replace(/\s+/g, '')}`}>
                        {lead.number}
                      </a>
                    </td>
                    <td>
                      <a className="gs-admin-link" href={`mailto:${lead.email}`}>
                        {lead.email}
                      </a>
                    </td>
                    <td>{lead.businessCategory}</td>
                    <td className="gs-admin-td-quote">{formatInr(lead.quotation)}</td>
                    <td>{lead.reachOutPlatform}</td>
                    <td>{lead.referred || 'None / Direct'}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="gs-admin-actions">
                        <button
                          type="button"
                          onClick={() => openEditDrawer(lead)}
                          aria-label={`Edit ${lead.name}`}
                          className="gs-admin-icon-btn"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(lead)}
                          aria-label={`Delete ${lead.name}`}
                          className="gs-admin-icon-btn gs-admin-icon-btn-del"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {drawerOpen && (
        <div className="gs-admin-overlay" onClick={closeDrawer}>
          <aside className="gs-admin-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="gs-admin-drawer-head">
              <div>
                <h2>{editingLead ? 'Edit Lead' : 'Add New Lead'}</h2>
                <p>Validated and sanitized server-side.</p>
              </div>
              <button type="button" onClick={closeDrawer} aria-label="Close drawer" className="gs-admin-icon-btn">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div className="gs-admin-drawer-body">
                {formError && (
                  <div role="alert" className="gs-admin-alert">
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="gs-admin-field">
                  <label className="gs-admin-label">1. Name (Contact / Company) *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Aarav Sharma / Harbor Café"
                    className="gs-admin-input"
                  />
                  {fieldErrors.name && <p className="gs-admin-field-error">{fieldErrors.name}</p>}
                </div>

                <div className="gs-admin-row-2">
                  <div className="gs-admin-field">
                    <label className="gs-admin-label">2. Project Type *</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData((p) => ({ ...p, projectType: e.target.value }))}
                      className="gs-admin-select"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="gs-admin-field">
                    <label className="gs-admin-label">5. Business Category *</label>
                    <select
                      value={formData.businessCategory}
                      onChange={(e) => setFormData((p) => ({ ...p, businessCategory: e.target.value }))}
                      className="gs-admin-select"
                    >
                      {BUSINESS_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="gs-admin-row-2">
                  <div className="gs-admin-field">
                    <label className="gs-admin-label">3. Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.number}
                      onChange={(e) => setFormData((p) => ({ ...p, number: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className="gs-admin-input"
                    />
                    {fieldErrors.number && <p className="gs-admin-field-error">{fieldErrors.number}</p>}
                  </div>

                  <div className="gs-admin-field">
                    <label className="gs-admin-label">4. Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      placeholder="owner@company.com"
                      className="gs-admin-input"
                    />
                    {fieldErrors.email && <p className="gs-admin-field-error">{fieldErrors.email}</p>}
                  </div>
                </div>

                <div className="gs-admin-row-2">
                  <div className="gs-admin-field">
                    <label className="gs-admin-label">6. Quotation (₹ INR) *</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={formData.quotation}
                      onChange={(e) => setFormData((p) => ({ ...p, quotation: e.target.value }))}
                      placeholder="12000"
                      className="gs-admin-input"
                    />
                    {fieldErrors.quotation && <p className="gs-admin-field-error">{fieldErrors.quotation}</p>}
                  </div>

                  <div className="gs-admin-field">
                    <label className="gs-admin-label">7. Reach-out Platform *</label>
                    <select
                      value={formData.reachOutPlatform}
                      onChange={(e) => setFormData((p) => ({ ...p, reachOutPlatform: e.target.value }))}
                      className="gs-admin-select"
                    >
                      {REACH_OUT_PLATFORMS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="gs-admin-field">
                  <label className="gs-admin-label">8. Referred</label>
                  <input
                    type="text"
                    value={formData.referred}
                    onChange={(e) => setFormData((p) => ({ ...p, referred: e.target.value }))}
                    placeholder="Referrer name or None / Direct"
                    className="gs-admin-input"
                  />
                </div>
              </div>

              <div className="gs-admin-drawer-foot">
                <button type="button" onClick={closeDrawer} className="gs-admin-btn gs-admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="gs-admin-btn gs-admin-btn-primary">
                  {saving ? 'Saving…' : editingLead ? 'Save Changes' : 'Create Lead'}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {deleteTarget && (
        <div className="gs-admin-modal-overlay" onClick={() => !deleting && setDeleteTarget(null)}>
          <div className="gs-admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Lead?</h3>
            <p>
              Are you sure you want to permanently delete <strong>{deleteTarget.name}</strong>? This action is recorded in the audit log and cannot be undone.
            </p>
            <div className="gs-admin-modal-actions">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="gs-admin-btn gs-admin-btn-outline"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="gs-admin-btn gs-admin-btn-danger"
              >
                {deleting ? 'Deleting…' : 'Delete Lead'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="gs-admin-toast">
          <CheckCircle2 size={16} color="#34d399" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
