import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getSupportInfo, submitSupport } from '../api'

const IcPhone = ()=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1.08h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
const IcMail  = ()=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
const IcClock = ()=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const IcCheck = ()=><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>

const CONTACT_CARDS = (info) => [
  { icon:<IcPhone/>, label:'Helpline',  value: info?.phone||'1800-XXX-XXXX', sub:'Toll-free · Mon–Sat',   color:'#7c3aed', bg:'#f5f3ff' },
  { icon:<IcMail/>,  label:'Email',     value: info?.email||'support@savomart.in', sub:'Reply in 24hrs', color:'#0369a1', bg:'#f0f9ff' },
  { icon:<IcClock/>, label:'Hours',     value: info?.hours||'9 AM – 6 PM IST',     sub:'Mon – Saturday', color:'#047857', bg:'#f0fdf4' },
]

export default function Support() {
  const { user } = useAuth()
  const [info, setInfo]     = useState(null)
  const [form, setForm]     = useState({ name:user?.name||'', mobile:user?.mobile||'', issue_category:'', description:'' })
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted]= useState(false)
  const [error, setError]    = useState('')

  useEffect(()=>{ getSupportInfo().then(r=>setInfo(r.data)) },[])

  const handleSubmit = async(e)=>{
    e.preventDefault(); setError('')
    if(!form.issue_category||!form.description.trim()){ setError('Please fill in all required fields.'); return }
    setLoading(true)
    try {
      await submitSupport({...form, user_id:user.user_id})
      setSubmitted(true)
    } catch { setError('Failed to submit. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <div className="page">
      <div className="animate-up">
        <h1 className="page-title">Customer Support</h1>
        <p className="page-subtitle">We're always here to help</p>
      </div>

      {/* Contact cards */}
      <div className="grid-3 animate-up-1" style={{ marginBottom:36 }}>
        {CONTACT_CARDS(info).map(c=>(
          <div key={c.label} className="card" style={{ padding:'24px 20px', border:'1px solid var(--border)', transition:'all 0.25s' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='var(--sh-lg)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--sh-sm)'}}>
            <div style={{ width:48,height:48,background:c.bg,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',color:c.color,marginBottom:16 }}>
              {c.icon}
            </div>
            <p style={{ fontSize:'0.72rem', fontWeight:700, color:'var(--ink-40)', textTransform:'uppercase', letterSpacing:'0.6px', marginBottom:4 }}>{c.label}</p>
            <p style={{ fontWeight:700, fontSize:'0.95rem', color:'var(--ink)', lineHeight:1.4, marginBottom:3 }}>{c.value}</p>
            <p style={{ fontSize:'0.78rem', color:'var(--ink-40)' }}>{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="animate-up-2" style={{ display:'grid', gridTemplateColumns:'clamp(280px,40%,440px) 1fr', gap:24, alignItems:'start' }}>
        {/* Left: info panel */}
        <div>
          <div style={{ background:'linear-gradient(135deg,#2e0d3a,#782B90)', borderRadius:'var(--r-xl)', padding:'28px 24px', color:'#fff', marginBottom:16 }}>
            <h3 style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'1.3rem', marginBottom:12 }}>Before you reach out</h3>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
              {[
                ['🔍','Check our FAQs for instant answers'],
                ['⏰','Support hours: Mon–Sat, 9AM–6PM'],
                ['📋','Have your order ID or mobile ready'],
                ['💬','AI chat (coming soon) for 24/7 help'],
              ].map(([e,t])=>(
                <li key={t} style={{ display:'flex', gap:10, fontSize:'0.85rem', color:'rgba(255,255,255,0.75)', lineHeight:1.5 }}>
                  <span style={{ flexShrink:0 }}>{e}</span>{t}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ background:'var(--yellow)', borderRadius:'var(--r-lg)', padding:'16px 20px' }}>
            <p style={{ fontWeight:700, fontSize:'0.9rem', color:'var(--purple-dark)', marginBottom:4 }}>🚀 Quick resolution</p>
            <p style={{ fontSize:'0.82rem', color:'var(--purple-dark)', opacity:0.8, lineHeight:1.5 }}>
              90% of issues are resolved within 4 hours during working hours.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div className="card" style={{ padding:'clamp(20px,3vw,32px)' }}>
          <h3 style={{ fontFamily:'Playfair Display,serif', fontWeight:700, fontSize:'1.3rem', color:'var(--purple-dark)', marginBottom:4 }}>
            Submit a Help Request
          </h3>
          <p style={{ fontSize:'0.85rem', color:'var(--ink-40)', marginBottom:24, lineHeight:1.6 }}>
            Fill in the details below and our team will get back to you.
          </p>

          {submitted ? (
            <div style={{ textAlign:'center', padding:'32px 0' }} className="animate-scale">
              <div style={{ width:72,height:72,background:'#f0fdf4',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px',color:'#16a34a' }}>
                <IcCheck/>
              </div>
              <h3 style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'1.4rem', color:'var(--purple-dark)', marginBottom:8 }}>Request Submitted!</h3>
              <p style={{ color:'var(--ink-40)', fontSize:'0.9rem', lineHeight:1.6, maxWidth:300, margin:'0 auto 24px' }}>
                We'll contact you at <strong style={{ color:'var(--ink)' }}>{form.mobile}</strong> within 24 business hours.
              </p>
              <button className="btn btn-ghost" onClick={()=>{setSubmitted(false);setForm({...form,description:'',issue_category:''})}}>
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="input-group">
                  <label>Your Name *</label>
                  <input className="input" placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
                </div>
                <div className="input-group">
                  <label>Mobile Number *</label>
                  <input className="input" placeholder="+91 98765 43210" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} required />
                </div>
              </div>

              <div className="input-group">
                <label>Issue Category *</label>
                <select className="input" value={form.issue_category} onChange={e=>setForm({...form,issue_category:e.target.value})} required>
                  <option value="">Select a category…</option>
                  {(info?.categories||['Order Issue','Points / Rewards','Coupon Problem','App Feedback','Other']).map(c=>(
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="input-group" style={{ marginBottom:24 }}>
                <label>Describe your issue *</label>
                <textarea className="input" rows={5} placeholder="Please provide as much detail as possible — order numbers, dates, what happened…" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required style={{ resize:'vertical' }}/>
              </div>

              {error && (
                <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:8, padding:'10px 14px', marginBottom:16, fontSize:'0.85rem', color:'var(--error)', display:'flex', gap:8 }}>
                  <span>⚠️</span><span>{error}</span>
                </div>
              )}

              <button className="btn btn-primary btn-full" type="submit" disabled={loading} style={{ gap:10 }}>
                {loading ? <><span className="spinner" style={{ width:18,height:18,margin:0,borderWidth:2 }}/>Submitting…</> : '📤 Submit Help Request'}
              </button>

              <p style={{ fontSize:'0.75rem', color:'var(--ink-40)', marginTop:12, textAlign:'center', lineHeight:1.6 }}>
                By submitting, you agree to be contacted by our support team regarding this request.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Responsive: stack form on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .animate-up-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
