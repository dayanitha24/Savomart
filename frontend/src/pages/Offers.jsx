import { useEffect, useState } from 'react'
import { getOffers } from '../api'

export default function Offers() {
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    getOffers().then(r => setOffers(r.data)).finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'all' ? offers
    : filter === 'all_stores' ? offers.filter(o => o.is_all_stores)
    : offers.filter(o => !o.is_all_stores)

  if (loading) return <div className="page"><div className="spinner" /></div>

  return (
    <div className="page">
      <h1 className="page-title">Offers & Deals</h1>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {[
          { key: 'all', label: 'All Offers' },
          { key: 'all_stores', label: 'All Stores' },
          { key: 'store_specific', label: 'Store Specific' },
        ].map(t => (
          <button key={t.key}
            onClick={() => setFilter(t.key)}
            style={{
              padding: '8px 18px', borderRadius: 999,
              border: filter === t.key ? 'none' : '1.5px solid var(--border)',
              background: filter === t.key ? 'var(--purple)' : '#fff',
              color: filter === t.key ? '#fff' : 'var(--muted)',
              fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
              transition: 'all 0.2s'
            }}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map(offer => (
          <div key={offer.id} className="card" style={{ overflow: 'hidden', padding: 0 }}>
            {/* Color banner */}
            <div style={{
              background: offer.image_color || 'var(--purple)',
              padding: '20px 20px 16px',
              position: 'relative'
            }}>
              <span style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(0,0,0,0.2)', color: '#fff',
                padding: '3px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 600
              }}>
                {offer.is_all_stores ? '🌐 All Stores' : `📍 Store Specific`}
              </span>
              <div style={{
                fontFamily: 'Syne, sans-serif', fontWeight: 800,
                fontSize: '2rem', color: '#FFF200'
              }}>
                {offer.discount}
              </div>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 6, fontSize: '1.05rem' }}>
                {offer.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                {offer.description}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 10 }}>
                Valid until: {offer.valid_until}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
          No offers in this category right now.
        </div>
      )}
    </div>
  )
}
