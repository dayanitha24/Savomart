import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getSupportInfo, submitSupport } from '../api'

export default function Support() {
  const { user } = useAuth()
  const [info, setInfo] = useState(null)
  const [form, setForm] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '',
    issue_category: '',
    description: ''
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getSupportInfo().then(r => setInfo(r.data))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.issue_category || !form.description.trim()) {
      setError('Please fill all fields'); return
    }
    setLoading(true)
    try {
      await submitSupport({ ...form, user_id: user.user_id })
      setSubmitted(true)
    } catch {
      setError('Failed to submit. Please try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="page">
      <h1 className="page-title">Customer Support</h1>

      {/* Contact Info */}
      {info && (
        <div className="grid-3" style={{ marginBottom: 24 }}>
          {[
            { icon: '📞', label: 'Helpline', value: info.phone },
            { icon: '✉️', label: 'Email', value: info.email },
            { icon: '🕐', label: 'Hours', value: info.hours },
          ].map(c => (
            <div key={c.label} className="card" style={{ textAlign: 'center', padding: '20px 16px' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{c.icon}</div>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>{c.label}</p>
              <p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{c.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Request Form */}
      <div className="card">
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 4, color: 'var(--purple)' }}>
          Submit a Help Request
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 20 }}>
          Fill the form and we'll get back to you within 24 hours.
        </p>

        {submitted ? (
          <div style={{
            textAlign: 'center', padding: '32px 0',
            background: '#f0fff4', borderRadius: 12
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>✅</div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', color: '#27ae60', fontWeight: 700, marginBottom: 6 }}>
              Request Submitted!
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              Our team will contact you at {form.mobile} within 24 hours.
            </p>
            <button className="btn btn-primary" style={{ marginTop: 20 }}
              onClick={() => { setSubmitted(false); setForm({ ...form, description: '', issue_category: '' }) }}>
              Submit Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="input-group">
                <label>Your Name</label>
                <input className="input" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="input-group">
                <label>Mobile Number</label>
                <input className="input" value={form.mobile}
                  onChange={e => setForm({ ...form, mobile: e.target.value })} required />
              </div>
            </div>

            <div className="input-group">
              <label>Issue Category</label>
              <select className="input" value={form.issue_category}
                onChange={e => setForm({ ...form, issue_category: e.target.value })} required>
                <option value="">Select a category</option>
                {info?.categories?.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label>Describe your issue</label>
              <textarea className="input" rows={4} value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Please describe your issue in detail..."
                style={{ resize: 'vertical' }} required />
            </div>

            {error && (
              <p style={{ color: '#c0392b', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>
            )}

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
