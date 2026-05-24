import { useEffect, useState } from 'react'
<<<<<<< HEAD
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getProfile } from '../api'

const TIER = {
  Bronze:  { color:'#b45309', bg:'#fef3c7', next:'Silver',   at:500  },
  Silver:  { color:'#4b5563', bg:'#f3f4f6', next:'Gold',     at:2000 },
  Gold:    { color:'#d97706', bg:'#fffbeb', next:'Platinum', at:5000 },
  Platinum:{ color:'#782B90', bg:'#f7eefb', next:null,       at:null  },
}

const IcGift  = ()=><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></svg>
const IcStar  = ()=><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
const IcArrow = ()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const IcZap   = ()=><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
const IcClock = ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>

=======
import { useAuth } from '../context/AuthContext'
import { getProfile } from '../api'

>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
export default function Dashboard() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
<<<<<<< HEAD
  const navigate = useNavigate()

  useEffect(()=>{
    getProfile(user.user_id).then(r=>setProfile(r.data)).finally(()=>setLoading(false))
  },[])

  if (loading) return <div className="page"><div className="loading-screen"><div className="spinner"/><span>Loading your account…</span></div></div>

  const tierKey  = profile.points >= 5000 ? 'Platinum' : profile.points >= 2000 ? 'Gold' : profile.points >= 500 ? 'Silver' : 'Bronze'
  const tier     = TIER[tierKey]
  const progress = tier.at ? Math.min((profile.points / tier.at) * 100, 100) : 100

  return (
    <div className="page">
      {/* ── HERO POINTS CARD ─────────────────────────────────────────── */}
      <div className="animate-up" style={{
        background:'linear-gradient(135deg, #2e0d3a 0%, #782B90 60%, #9b3db8 100%)',
        borderRadius:'var(--r-xl)', padding:'clamp(24px,4vw,40px)',
        marginBottom:28, position:'relative', overflow:'hidden',
      }}>
        {/* Background orbs */}
        <div style={{ position:'absolute', top:-80, right:-80, width:260, height:260, borderRadius:'50%', background:'rgba(255,242,0,0.07)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:-50, left:-40, width:180, height:180, borderRadius:'50%', background:'rgba(255,255,255,0.04)', pointerEvents:'none' }}/>

        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:28, flexWrap:'wrap', gap:12 }}>
            <div>
              <p style={{ color:'rgba(255,255,255,0.6)', fontSize:'0.82rem', marginBottom:4 }}>Hello,</p>
              <h2 style={{ fontFamily:'Playfair Display,serif', fontWeight:700, fontSize:'clamp(1.3rem,3vw,1.8rem)', color:'#fff' }}>
                {profile.name || `+91 ${profile.mobile}`}
              </h2>
              {profile.email && <p style={{ color:'rgba(255,255,255,0.45)', fontSize:'0.82rem', marginTop:2 }}>{profile.email}</p>}
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:6, background:tier.bg, padding:'7px 16px', borderRadius:999 }}>
              <span style={{ color:tier.color }}><IcStar/></span>
              <span style={{ fontWeight:700, fontSize:'0.85rem', color:tier.color }}>{tierKey} Member</span>
            </div>
          </div>

          <div style={{ marginBottom:24 }}>
            <p style={{ color:'rgba(255,255,255,0.55)', fontSize:'0.78rem', textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:6 }}>Loyalty Points Balance</p>
            <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
              <span style={{ fontFamily:'Playfair Display,serif', fontWeight:900, fontSize:'clamp(2.5rem,7vw,4rem)', color:'#FFF200', lineHeight:1 }}>
                {profile.points.toLocaleString()}
              </span>
              <span style={{ color:'rgba(255,255,255,0.45)', fontSize:'1.1rem' }}>pts</span>
              <span style={{ marginLeft:'auto', color:'rgba(255,255,255,0.6)', fontSize:'0.85rem', fontWeight:500 }}>
                ≈ ₹{(profile.points * 0.25).toFixed(0)} value
              </span>
            </div>
          </div>

          {tier.at && (
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.78rem', color:'rgba(255,255,255,0.5)', marginBottom:7 }}>
                <span>{profile.points.toLocaleString()} pts</span>
                <span>{Math.round(tier.at - profile.points)} pts to {tier.next}</span>
              </div>
              <div style={{ height:6, background:'rgba(255,255,255,0.15)', borderRadius:3, overflow:'hidden' }}>
                <div style={{ height:'100%', background:'#FFF200', borderRadius:3, width:`${progress}%`, transition:'width 1s var(--ease-out)' }}/>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── QUICK STATS ─────────────────────────────────────────────── */}
      <div className="grid-3 animate-up-1" style={{ marginBottom:28 }}>
        {[
          { label:'Active Coupons',  value: profile.coupons.length,          accent:'var(--purple)' },
          { label:'Member Since',    value: profile.member_since,             accent:'#d97706' },
          { label:'Points Value',    value:`₹${(profile.points*0.25).toFixed(0)}`, accent:'#059669' },
        ].map(s=>(
          <div key={s.label} className="card" style={{ textAlign:'center', padding:'20px 16px' }}>
            <p style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:s.accent, marginBottom:4 }}>{s.value}</p>
            <p style={{ fontSize:'0.78rem', color:'var(--ink-40)', fontWeight:500 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── QUICK NAV TILES ─────────────────────────────────────────── */}
      <div className="grid-2 animate-up-2" style={{ marginBottom:28 }}>
        {[
          { label:'Browse Offers',   sub:'Deals & discounts', to:'/offers', bg:'linear-gradient(135deg,#782B90,#9b3db8)', emoji:'🎁' },
          { label:'Find Stores',     sub:'Map & directions',  to:'/stores', bg:'linear-gradient(135deg,#1e40af,#3b82f6)', emoji:'📍' },
        ].map(t=>(
          <div key={t.to} className="card card-hover" onClick={()=>navigate(t.to)} style={{
            background:t.bg, border:'none', cursor:'pointer', padding:'clamp(20px,3vw,28px)',
            display:'flex', justifyContent:'space-between', alignItems:'flex-end',
          }}>
            <div>
              <div style={{ fontSize:'2rem', marginBottom:10 }}>{t.emoji}</div>
              <h3 style={{ fontFamily:'Playfair Display,serif', fontWeight:700, fontSize:'1.1rem', color:'#fff', marginBottom:4 }}>{t.label}</h3>
              <p style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.6)' }}>{t.sub}</p>
            </div>
            <span style={{ color:'rgba(255,255,255,0.7)' }}><IcArrow/></span>
=======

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
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
          </div>
        ))}
      </div>

<<<<<<< HEAD
      {/* ── COUPONS ─────────────────────────────────────────────────── */}
      <div className="animate-up-3">
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
          <h2 style={{ fontFamily:'Playfair Display,serif', fontWeight:700, fontSize:'1.3rem', color:'var(--purple-dark)' }}>
            My Coupons
          </h2>
          <span style={{ background:'var(--purple-pale)', color:'var(--purple)', padding:'4px 12px', borderRadius:999, fontSize:'0.8rem', fontWeight:700 }}>
            {profile.coupons.length} active
          </span>
        </div>

        {profile.coupons.length === 0 ? (
          <div className="card" style={{ textAlign:'center', padding:'40px 24px', color:'var(--ink-40)' }}>
            <div style={{ fontSize:'2.5rem', marginBottom:12 }}>🎫</div>
            <p>No active coupons right now.<br />Keep shopping to earn more!</p>
          </div>
        ) : (
          <div style={{ display:'grid', gap:12, gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))' }}>
            {profile.coupons.map(c=>(
              <div key={c.id} style={{
                display:'flex', background:'var(--surface)',
                borderRadius:'var(--r-lg)', overflow:'hidden',
                boxShadow:'var(--sh-sm)', border:'1.5px dashed var(--border)',
                transition:'box-shadow 0.2s, transform 0.2s',
              }} onMouseEnter={e=>{e.currentTarget.style.boxShadow='var(--sh-md)';e.currentTarget.style.transform='translateY(-2px)'}}
                 onMouseLeave={e=>{e.currentTarget.style.boxShadow='var(--sh-sm)';e.currentTarget.style.transform='none'}}>
                {/* Left accent */}
                <div style={{ background:'linear-gradient(180deg,var(--purple),var(--purple-dark))', width:72, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flexShrink:0, padding:'16px 8px' }}>
                  <span style={{ fontFamily:'Playfair Display,serif', fontWeight:900, fontSize:'1.3rem', color:'#FFF200', lineHeight:1 }}>{c.discount}</span>
                  <span style={{ color:'rgba(255,242,0,0.6)', fontSize:'0.65rem', fontWeight:600, marginTop:2 }}>OFF</span>
                </div>
                {/* Separator */}
                <div style={{ width:1, background:'repeating-linear-gradient(to bottom,transparent,transparent 5px,var(--border) 5px,var(--border) 10px)', flexShrink:0 }}/>
                {/* Content */}
                <div style={{ padding:'14px 16px', flex:1, minWidth:0 }}>
                  <p style={{ fontFamily:'Playfair Display,serif', fontWeight:700, fontSize:'0.95rem', color:'var(--purple)', marginBottom:3 }}>{c.code}</p>
                  <p style={{ fontSize:'0.8rem', color:'var(--ink-40)', lineHeight:1.5, marginBottom:6 }}>{c.description}</p>
                  <div style={{ display:'flex', alignItems:'center', gap:4, fontSize:'0.73rem', color:'var(--ink-40)' }}>
                    <IcClock/> Expires {c.expires_at}
                  </div>
                </div>
=======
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
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
