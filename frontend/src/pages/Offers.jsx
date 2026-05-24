import { useEffect, useState } from 'react'
import { getOffers } from '../api'

<<<<<<< HEAD
const COLORS = {
  '#782B90':['135deg','#782B90','#9b3db8'],
  '#2B9078':['135deg','#0f766e','#2B9078'],
  '#906E2B':['135deg','#78350f','#906E2B'],
  '#2B4590':['135deg','#1e3a8a','#2B4590'],
}
const grad = (c)=>{
  const e=COLORS[c]||['135deg','#782B90','#9b3db8']
  return `linear-gradient(${e[0]},${e[1]},${e[2]})`
}

const IcStore  = ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
const IcGlobe  = ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
const IcClock  = ()=><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const IcZap    = ()=><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>

=======
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
export default function Offers() {
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
<<<<<<< HEAD
  const [hovered, setHovered] = useState(null)

  useEffect(()=>{
    getOffers().then(r=>setOffers(r.data)).finally(()=>setLoading(false))
  },[])

  const filtered = filter==='all' ? offers
    : filter==='all_stores' ? offers.filter(o=>o.is_all_stores)
    : offers.filter(o=>!o.is_all_stores)

  if (loading) return <div className="page"><div className="loading-screen"><div className="spinner"/><span>Loading offers…</span></div></div>

  return (
    <div className="page">
      <div className="animate-up">
        <h1 className="page-title">Offers & Deals</h1>
        <p className="page-subtitle">Handpicked savings just for you</p>
      </div>

      {/* ── FEATURED BANNER ─────────────────────────────── */}
      {offers[0] && (
        <div className="animate-up-1" style={{
          background: grad(offers[0].image_color || '#782B90'),
          borderRadius:'var(--r-xl)', padding:'clamp(24px,4vw,40px)',
          marginBottom:28, position:'relative', overflow:'hidden',
          display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16,
        }}>
          <div style={{ position:'absolute',top:-60,right:-60,width:200,height:200,borderRadius:'50%',background:'rgba(255,255,255,0.07)',pointerEvents:'none' }}/>
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
              <span style={{ background:'var(--yellow)', color:'var(--purple-dark)', padding:'3px 10px', borderRadius:999, fontSize:'0.72rem', fontWeight:700, display:'flex', alignItems:'center', gap:4 }}><IcZap/> FEATURED</span>
              {offers[0].is_all_stores
                ? <span style={{ background:'rgba(255,255,255,0.15)', color:'#fff', padding:'3px 10px', borderRadius:999, fontSize:'0.72rem', fontWeight:600, display:'flex', alignItems:'center', gap:4 }}><IcGlobe/> All Stores</span>
                : <span style={{ background:'rgba(255,255,255,0.15)', color:'#fff', padding:'3px 10px', borderRadius:999, fontSize:'0.72rem', fontWeight:600, display:'flex', alignItems:'center', gap:4 }}><IcStore/> Store Specific</span>}
            </div>
            <h2 style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'clamp(1.3rem,3vw,2rem)', color:'#fff', marginBottom:8, maxWidth:420 }}>{offers[0].title}</h2>
            <p style={{ color:'rgba(255,255,255,0.7)', fontSize:'0.9rem', lineHeight:1.6, maxWidth:380 }}>{offers[0].description}</p>
          </div>
          <div style={{ textAlign:'center', flexShrink:0 }}>
            <div style={{ fontFamily:'Playfair Display,serif', fontWeight:900, fontSize:'clamp(2.5rem,7vw,4rem)', color:'#FFF200', lineHeight:1 }}>{offers[0].discount}</div>
            <div style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.8rem', marginTop:4, display:'flex', alignItems:'center', gap:4, justifyContent:'center' }}>
              <IcClock/> Until {offers[0].valid_until}
            </div>
          </div>
        </div>
      )}

      {/* ── FILTER TABS ─────────────────────────────────── */}
      <div className="filter-tabs animate-up-2">
        {[
          { key:'all',          label:'All Offers' },
          { key:'all_stores',   label:'🌐 All Stores' },
          { key:'store_specific',label:'📍 Store Specific' },
        ].map(t=>(
          <button key={t.key} className={`filter-tab${filter===t.key?' active':''}`} onClick={()=>setFilter(t.key)}>
            {t.label}
          </button>
        ))}
        <span style={{ marginLeft:'auto', color:'var(--ink-40)', fontSize:'0.82rem', alignSelf:'center', whiteSpace:'nowrap' }}>
          {filtered.length} offer{filtered.length!==1?'s':''}
        </span>
      </div>

      {/* ── OFFERS GRID ─────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign:'center', padding:'60px 24px', color:'var(--ink-40)' }}>
          <div style={{ fontSize:'2.5rem', marginBottom:12 }}>🏷️</div>
          <p style={{ fontWeight:500 }}>No offers in this category right now.</p>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
          {filtered.slice(offers[0]?1:0).map((offer,i)=>(
            <div key={offer.id}
              onMouseEnter={()=>setHovered(offer.id)}
              onMouseLeave={()=>setHovered(null)}
              className="animate-up"
              style={{
                borderRadius:'var(--r-lg)', overflow:'hidden',
                boxShadow: hovered===offer.id ? 'var(--sh-xl)' : 'var(--sh-sm)',
                transform: hovered===offer.id ? 'translateY(-4px) scale(1.01)' : 'none',
                transition:'all 0.3s var(--ease-out)',
                animationDelay:`${i*0.05}s`,
                background:'var(--surface)',
                border:'1px solid var(--border)',
              }}>
              {/* Color header */}
              <div style={{ background:grad(offer.image_color||'#782B90'), padding:'20px 20px 16px', position:'relative', overflow:'hidden' }}>
                <div style={{ position:'absolute',top:-30,right:-30,width:100,height:100,borderRadius:'50%',background:'rgba(255,255,255,0.07)' }}/>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', position:'relative' }}>
                  <div style={{ fontFamily:'Playfair Display,serif', fontWeight:900, fontSize:'2rem', color:'#FFF200', lineHeight:1 }}>{offer.discount}</div>
                  {offer.is_all_stores
                    ? <span style={{ background:'rgba(255,255,255,0.18)', color:'rgba(255,255,255,0.9)', padding:'3px 10px', borderRadius:999, fontSize:'0.68rem', fontWeight:600, display:'flex', alignItems:'center', gap:3 }}><IcGlobe/> All Stores</span>
                    : <span style={{ background:'rgba(255,255,255,0.18)', color:'rgba(255,255,255,0.9)', padding:'3px 10px', borderRadius:999, fontSize:'0.68rem', fontWeight:600, display:'flex', alignItems:'center', gap:3 }}><IcStore/> Store Only</span>}
                </div>
              </div>
              {/* Content */}
              <div style={{ padding:'16px 20px 20px' }}>
                <h3 style={{ fontFamily:'Playfair Display,serif', fontWeight:700, fontSize:'1.05rem', color:'var(--ink)', marginBottom:6, lineHeight:1.4 }}>{offer.title}</h3>
                <p style={{ fontSize:'0.83rem', color:'var(--ink-40)', lineHeight:1.6, marginBottom:12 }}>{offer.description}</p>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:4, fontSize:'0.75rem', color:'var(--ink-40)' }}>
                    <IcClock/> Valid until {offer.valid_until}
                  </div>
                  <div style={{ width:8, height:8, borderRadius:'50%', background:'#22c55e', boxShadow:'0 0 6px rgba(34,197,94,0.5)' }}/>
                </div>
              </div>
            </div>
          ))}
=======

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
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
        </div>
      )}
    </div>
  )
}
