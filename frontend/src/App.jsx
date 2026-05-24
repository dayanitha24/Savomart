import { BrowserRouter, Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Offers from './pages/Offers'
import Stores from './pages/Stores'
import Support from './pages/Support'
import './index.css'

<<<<<<< HEAD
/* ── Icons (inline SVG to avoid extra deps) ─────────────────────────── */
const IcHome     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
const IcTag      = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
const IcMap      = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
const IcHeadset  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>
const IcLogOut   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

=======
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

<<<<<<< HEAD
const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home',    Icon: IcHome },
  { to: '/offers',    label: 'Offers',  Icon: IcTag  },
  { to: '/stores',    label: 'Stores',  Icon: IcMap  },
  { to: '/support',   label: 'Support', Icon: IcHeadset },
]

=======
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
function Nav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  if (!user) return null

  return (
<<<<<<< HEAD
    <>
      {/* Desktop top nav */}
      <nav className="nav">
        <div className="nav-logo">
          <div className="nav-logo-mark">S</div>
          <span className="nav-logo-text">SAVO<span>mart</span></span>
        </div>
        <div className="nav-links">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              <Icon />{label}
            </NavLink>
          ))}
        </div>
        <button className="nav-logout" onClick={() => { logout(); navigate('/login') }}>
          Sign out
        </button>
      </nav>

      {/* Mobile bottom nav */}
      <nav className="mobile-nav">
        <div className="mobile-nav-inner">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => 'mobile-nav-item' + (isActive ? ' active' : '')}>
              <Icon />{label}
            </NavLink>
          ))}
          <button className="mobile-nav-item mobile-nav-logout" onClick={() => { logout(); navigate('/login') }}>
            <IcLogOut />Out
          </button>
        </div>
      </nav>
    </>
=======
    <nav className="nav">
      <div className="nav-logo">SAVO<span>mart</span></div>
      <div className="nav-links">
        <NavLink to="/dashboard" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          🏠 Home
        </NavLink>
        <NavLink to="/offers" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          🎁 Offers
        </NavLink>
        <NavLink to="/stores" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          📍 Stores
        </NavLink>
        <NavLink to="/support" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          💬 Support
        </NavLink>
      </div>
      <button className="nav-logout" onClick={() => { logout(); navigate('/login') }}>
        Logout
      </button>
    </nav>
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
<<<<<<< HEAD
          <Route path="/login"     element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/offers"    element={<PrivateRoute><Offers /></PrivateRoute>} />
          <Route path="/stores"    element={<PrivateRoute><Stores /></PrivateRoute>} />
          <Route path="/support"   element={<PrivateRoute><Support /></PrivateRoute>} />
          <Route path="*"          element={<Navigate to="/dashboard" replace />} />
=======
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/offers" element={<PrivateRoute><Offers /></PrivateRoute>} />
          <Route path="/stores" element={<PrivateRoute><Stores /></PrivateRoute>} />
          <Route path="/support" element={<PrivateRoute><Support /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
