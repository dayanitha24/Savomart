import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { sendOTP, verifyOTP } from '../api'

export default function Login() {
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('mobile') // 'mobile' | 'otp'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [devOtp, setDevOtp] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSendOTP = async (e) => {
    e.preventDefault()
    setError('')
    if (mobile.length !== 10) { setError('Enter a valid 10-digit mobile number'); return }
    setLoading(true)
    try {
      const res = await sendOTP(mobile)
      setDevOtp(res.data.dev_otp)
      setStep('otp')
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
  }

  return (
    <div style={{
      minHeight: '100vh',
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

          <form onSubmit={step === 'mobile' ? handleSendOTP : handleVerifyOTP}>
            {step === 'mobile' ? (
              <div className="input-group">
                <label>Mobile Number</label>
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
                </div>
              </div>
            ) : (
              <div className="input-group">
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
                )}
              </div>
            )}

            {error && (
              <p style={{ color: '#c0392b', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>
            )}

            <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : step === 'mobile' ? 'Send OTP' : 'Verify & Login'}
            </button>

            {step === 'otp' && (
              <button type="button" onClick={() => { setStep('mobile'); setOtp(''); setError('') }}
                style={{ background: 'none', border: 'none', color: 'var(--purple)', cursor: 'pointer',
                  width: '100%', marginTop: 12, fontSize: '0.88rem', fontWeight: 500 }}>
                ← Change number
              </button>
            )}
          </form>

          <p style={{ marginTop: 24, fontSize: '0.8rem', color: 'var(--muted)', textAlign: 'center' }}>
            Demo: use mobile <strong>9999999999</strong> + OTP <strong>123456</strong>
          </p>
        </div>
      </div>
    </div>
  )
}
