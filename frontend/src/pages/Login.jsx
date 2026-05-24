import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { sendOTP, verifyOTP } from '../api'

export default function Login() {
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
<<<<<<< HEAD
  const [step, setStep] = useState('mobile')
=======
  const [step, setStep] = useState('mobile') // 'mobile' | 'otp'
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [devOtp, setDevOtp] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSendOTP = async (e) => {
<<<<<<< HEAD
    e.preventDefault(); setError('')
=======
    e.preventDefault()
    setError('')
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
    if (mobile.length !== 10) { setError('Enter a valid 10-digit mobile number'); return }
    setLoading(true)
    try {
      const res = await sendOTP(mobile)
      setDevOtp(res.data.dev_otp)
      setStep('otp')
<<<<<<< HEAD
    } catch { setError('Failed to send OTP. Please try again.') }
    finally { setLoading(false) }
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault(); setError('')
    setLoading(true)
    try {
      const res = await verifyOTP(mobile, otp)
      login(res.data); navigate('/dashboard')
    } catch { setError('Invalid OTP. Please try again.') }
    finally { setLoading(false) }
=======
    } catch {
      setError('Failed to send OTP. Try again.')
    } finally { setLoading(false) }
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await verifyOTP(mobile, otp)
      login(res.data)
      navigate('/dashboard')
    } catch {
      setError('Invalid OTP. Please try again.')
    } finally { setLoading(false) }
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
  }

  return (
    <div style={{
      minHeight: '100vh',
<<<<<<< HEAD
      background: 'linear-gradient(135deg, #2e0d3a 0%, #4e1a60 40%, #782B90 100%)',
      display: 'flex', alignItems: 'stretch',
    }}>
      {/* Left panel – hero */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: 'clamp(32px,6vw,80px)',
        position: 'relative', overflow: 'hidden',
      }} className="login-hero">
        {/* Decorative circles */}
        {[
          { w:380, h:380, t:-120, r:-80, o:0.08 },
          { w:220, h:220, b:-60, l:-60, o:0.06 },
          { w:140, h:140, t:'45%', l:'10%', o:0.05 },
        ].map((c,i)=>(
          <div key={i} style={{
            position:'absolute', width:c.w, height:c.h,
            top:c.t, right:c.r, bottom:c.b, left:c.l,
            borderRadius:'50%', background:`rgba(255,242,0,${c.o})`,
            pointerEvents:'none',
          }}/>
        ))}

        <div style={{ position:'relative', zIndex:1, textAlign:'center', maxWidth:420 }}>
          {/* Logo */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:14, marginBottom:40 }}>
            <div style={{
              width:56, height:56, background:'#FFF200', borderRadius:14,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:28, fontFamily:'Playfair Display,serif', fontWeight:900,
              color:'#4e1a60', boxShadow:'0 8px 24px rgba(255,242,0,0.4)',
            }}>S</div>
            <span style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'2rem', color:'#FFF200', letterSpacing:'-0.5px' }}>
              SAVO<span style={{ color:'rgba(255,255,255,0.85)' }}>mart</span>
            </span>
          </div>

          <h1 style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'clamp(1.8rem,3.5vw,2.8rem)', color:'#fff', lineHeight:1.2, marginBottom:16, letterSpacing:'-0.5px' }}>
            Your loyalty,<br />rewarded every day.
          </h1>
          <p style={{ color:'rgba(255,255,255,0.6)', fontSize:'1rem', lineHeight:1.7 }}>
            Earn points, unlock exclusive deals, and discover Savomart stores near you — all in one place.
          </p>

          {/* Feature pills */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:10, justifyContent:'center', marginTop:32 }}>
            {['🎁 Exclusive Offers','📍 Store Finder','⭐ Loyalty Points','💬 24h Support'].map(f=>(
              <span key={f} style={{ background:'rgba(255,242,0,0.12)', border:'1px solid rgba(255,242,0,0.2)', color:'rgba(255,255,255,0.8)', padding:'6px 14px', borderRadius:999, fontSize:'0.82rem', fontWeight:500 }}>{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel – form */}
      <div style={{
        width: 'min(100%,460px)',
        background: '#fff',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        padding: 'clamp(32px,6vw,64px) clamp(24px,5vw,56px)',
        boxShadow: '-20px 0 60px rgba(0,0,0,0.2)',
      }}>
        <div style={{ width:'100%', maxWidth:360 }}>
          <div style={{ marginBottom:36 }}>
            <h2 style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'1.75rem', color:'var(--purple-dark)', marginBottom:8, letterSpacing:'-0.3px' }}>
              {step === 'mobile' ? 'Welcome back' : 'Verify your number'}
            </h2>
            <p style={{ color:'var(--ink-40)', fontSize:'0.9rem', lineHeight:1.6 }}>
              {step === 'mobile'
                ? 'Sign in with your mobile number to access your loyalty account.'
                : `We sent a 6-digit OTP to +91 ${mobile}`}
            </p>
          </div>
=======
      background: 'linear-gradient(135deg, #782B90 0%, #5a1f6e 50%, #3d1549 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,242,0,0.12)', padding: '12px 24px',
            borderRadius: 16, marginBottom: 12
          }}>
            <div style={{
              width: 36, height: 36, background: '#FFF200',
              borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20
            }}>🛒</div>
            <span style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: '1.5rem', color: '#FFF200', letterSpacing: '-0.5px'
            }}>SAVO<span style={{ color: '#fff' }}>mart</span></span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            Your loyalty companion
          </p>
        </div>

        {/* Card */}
        <div className="card" style={{ borderRadius: 20, padding: 32 }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 700,
            fontSize: '1.3rem', color: 'var(--purple)', marginBottom: 8
          }}>
            {step === 'mobile' ? 'Sign in' : 'Verify OTP'}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem', marginBottom: 24 }}>
            {step === 'mobile'
              ? 'Enter your mobile number to receive a one-time password'
              : `OTP sent to +91 ${mobile}`}
          </p>
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8

          <form onSubmit={step === 'mobile' ? handleSendOTP : handleVerifyOTP}>
            {step === 'mobile' ? (
              <div className="input-group">
                <label>Mobile Number</label>
<<<<<<< HEAD
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <span style={{ padding:'13px 14px', background:'var(--purple-pale)', border:'2px solid var(--border)', borderRadius:'var(--r-md)', fontWeight:600, color:'var(--purple)', flexShrink:0, fontSize:'0.95rem' }}>+91</span>
                  <input className="input" type="tel" maxLength={10} placeholder="98765 43210"
                    value={mobile} onChange={e=>setMobile(e.target.value.replace(/\D/g,'').slice(0,10))}
                    autoFocus style={{ flex:1, letterSpacing:'1px' }} />
=======
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{
                    padding: '12px 14px', background: 'var(--bg)',
                    border: '2px solid var(--border)', borderRadius: 12,
                    color: 'var(--muted)', fontWeight: 500, fontSize: '1rem'
                  }}>+91</span>
                  <input
                    className="input" type="tel" maxLength={10}
                    placeholder="9876543210"
                    value={mobile} onChange={e => setMobile(e.target.value.replace(/\D/,'').slice(0,10))}
                    style={{ flex: 1 }}
                  />
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
                </div>
              </div>
            ) : (
              <div className="input-group">
<<<<<<< HEAD
                <label>One-time Password</label>
                <input className="input" type="text" maxLength={6} placeholder="• • • • • •"
                  value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,'').slice(0,6))}
                  autoFocus style={{ letterSpacing:'10px', fontSize:'1.4rem', textAlign:'center', fontWeight:700 }} />
                {devOtp && (
                  <div style={{ background:'#fefce8', border:'1px solid #fde68a', borderRadius:8, padding:'8px 12px', fontSize:'0.82rem', color:'#92400e', display:'flex', alignItems:'center', gap:6 }}>
                    <span>🔑</span>
                    <span>Dev mode — OTP is: <strong style={{ fontFamily:'monospace', letterSpacing:2 }}>{devOtp}</strong></span>
                  </div>
=======
                <label>Enter OTP</label>
                <input
                  className="input" type="text" maxLength={6}
                  placeholder="6-digit OTP"
                  value={otp} onChange={e => setOtp(e.target.value.replace(/\D/,'').slice(0,6))}
                  autoFocus
                  style={{ letterSpacing: 6, fontSize: '1.3rem', textAlign: 'center' }}
                />
                {devOtp && (
                  <p style={{
                    fontSize: '0.78rem', color: '#2ecc71',
                    background: '#f0fff4', padding: '6px 12px', borderRadius: 8, marginTop: 4
                  }}>
                    🔑 Dev mode — OTP is: <strong>{devOtp}</strong>
                  </p>
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
                )}
              </div>
            )}

            {error && (
<<<<<<< HEAD
              <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:8, padding:'10px 14px', marginBottom:16, fontSize:'0.85rem', color:'var(--error)', display:'flex', gap:8 }}>
                <span>⚠️</span><span>{error}</span>
              </div>
            )}

            <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={loading} style={{ marginTop:4 }}>
              {loading
                ? <><span className="spinner" style={{ width:18,height:18,margin:0,borderWidth:2 }} />Processing…</>
                : step==='mobile' ? 'Send OTP →' : 'Verify & Sign in →'}
            </button>

            {step === 'otp' && (
              <button type="button" onClick={()=>{setStep('mobile');setOtp('');setError('')}}
                style={{ background:'none', color:'var(--purple)', border:'none', cursor:'pointer', width:'100%', marginTop:14, fontSize:'0.875rem', fontWeight:500, padding:'8px' }}>
=======
              <p style={{ color: '#c0392b', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>
            )}

            <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : step === 'mobile' ? 'Send OTP' : 'Verify & Login'}
            </button>

            {step === 'otp' && (
              <button type="button" onClick={() => { setStep('mobile'); setOtp(''); setError('') }}
                style={{ background: 'none', border: 'none', color: 'var(--purple)', cursor: 'pointer',
                  width: '100%', marginTop: 12, fontSize: '0.88rem', fontWeight: 500 }}>
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
                ← Change number
              </button>
            )}
          </form>

<<<<<<< HEAD
          <div style={{ marginTop:32, padding:'16px', background:'var(--purple-pale)', borderRadius:'var(--r-md)', border:'1px solid var(--border)' }}>
            <p style={{ fontSize:'0.8rem', color:'var(--ink-40)', lineHeight:1.6 }}>
              <strong style={{ color:'var(--purple)' }}>Demo account</strong><br />
              Mobile: <code style={{ background:'rgba(120,43,144,0.1)', padding:'1px 6px', borderRadius:4, color:'var(--purple)', fontWeight:700 }}>9999999999</code>&ensp;
              OTP: <code style={{ background:'rgba(120,43,144,0.1)', padding:'1px 6px', borderRadius:4, color:'var(--purple)', fontWeight:700 }}>123456</code>
            </p>
          </div>
        </div>
      </div>

      {/* Responsive: stack vertically on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .login-hero { display: none !important; }
        }
      `}</style>
=======
          <p style={{ marginTop: 24, fontSize: '0.8rem', color: 'var(--muted)', textAlign: 'center' }}>
            Demo: use mobile <strong>9999999999</strong> + OTP <strong>123456</strong>
          </p>
        </div>
      </div>
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
    </div>
  )
}
