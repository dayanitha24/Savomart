import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getProfile } from '../api'

export default function Dashboard() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProfile(user.user_id).then(r => setProfile(r.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="page"><div className="spinner" /></div>

  const tierLevel = profile.points >= 2000 ? 'Gold' : profile.points >= 500 ? 'Silver' : 'Bronze'
  const tierColor = tierLevel === 'Gold' ? '#f39c12' : tierLevel === 'Silver' ? '#95a5a6' : '#cd6133'
  const nextTier = tierLevel === 'Bronze' ? 500 : tierLevel === 'Silver' ? 2000 : null
  const progress = nextTier ? Math.min((profile.points / nextTier) * 100, 100) : 100

  return (
    <div className="page">
      <h1 className="page-title">My Profile</h1>

      {/* Points Card */}
      <div style={{
        background: 'linear-gradient(135deg, var(--purple) 0%, var(--purple-dark) 100%)',
        borderRadius: 20, padding: 28, marginBottom: 20, color: '#fff',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', right: -20, top: -20,
          width: 160, height: 160, borderRadius: '50%',
          background: 'rgba(255,242,0,0.08)'
        }} />
        <div style={{
          position: 'absolute', right: 30, bottom: -30,
          width: 100, height: 100, borderRadius: '50%',
          background: 'rgba(255,242,0,0.05)'
        }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ opacity: 0.75, fontSize: '0.85rem', marginBottom: 4 }}>Hello,</p>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700 }}>
              {profile.name}
            </h2>
            <p style={{ opacity: 0.65, fontSize: '0.82rem', marginTop: 4 }}>{profile.mobile}</p>
          </div>
          <div style={{
            background: tierColor, color: '#fff',
            padding: '6px 14px', borderRadius: 999,
            fontWeight: 700, fontSize: '0.85rem',
            fontFamily: 'Syne, sans-serif'
          }}>
            {tierLevel} Member
          </div>
        </div>

        <div style={{ marginTop: 28 }}>
          <p style={{ opacity: 0.75, fontSize: '0.82rem', marginBottom: 2 }}>Loyalty Points</p>
          <p style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', fontWeight: 800, color: '#FFF200' }}>
            {profile.points.toLocaleString()}
            <span style={{ fontSize: '1rem', fontWeight: 400, color: 'rgba(255,255,255,0.6)', marginLeft: 6 }}>pts</span>
          </p>
        </div>

        {nextTier && (
          <div style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', opacity: 0.7, marginBottom: 6 }}>
              <span>{profile.points} pts</span>
              <span>{nextTier} pts for {tierLevel === 'Bronze' ? 'Silver' : 'Gold'}</span>
            </div>
            <div style={{ height: 6, background: 'rgba(255,255,255,0.2)', borderRadius: 3 }}>
              <div style={{
                height: '100%', background: '#FFF200',
                borderRadius: 3, width: `${progress}%`,
                transition: 'width 0.5s ease'
              }} />
            </div>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { label: 'Member Since', value: profile.member_since },
          { label: 'Active Coupons', value: profile.coupons.length },
          { label: 'Points Value', value: `₹${(profile.points * 0.25).toFixed(0)}` },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.3rem', color: 'var(--purple)' }}>
              {s.value}
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Coupons */}
      <div className="card">
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 16, color: 'var(--purple)' }}>
          My Coupons
        </h3>
        {profile.coupons.length === 0 ? (
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>No active coupons right now.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {profile.coupons.map(c => (
              <div key={c.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 16px', background: 'var(--bg)',
                borderRadius: 12, border: '1.5px dashed var(--border)'
              }}>
                <div>
                  <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: 'var(--purple)' }}>
                    {c.code}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 2 }}>{c.description}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 2 }}>Expires: {c.expires_at}</p>
                </div>
                <span className="chip chip-yellow" style={{ fontSize: '0.95rem' }}>{c.discount}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
