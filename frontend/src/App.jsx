import { BrowserRouter, Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Offers from './pages/Offers'
import Stores from './pages/Stores'
import Support from './pages/Support'
import './index.css'

/* ── Icons ─────────────────────────── */
const IcHome = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>

const IcTag = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/></svg>

const IcMap = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/></svg>

const IcHeadset = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0118 0v6"/></svg>

const IcLogOut = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/></svg>

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', Icon: IcHome },
  { to: '/offers', label: 'Offers', Icon: IcTag },
  { to: '/stores', label: 'Stores', Icon: IcMap },
  { to: '/support', label: 'Support', Icon: IcHeadset },
]

function Nav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  return (
    <>
      <nav className="nav">
        <div className="nav-logo">
          SAVO<span>mart</span>
        </div>

        <div className="nav-links">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' active' : '')
              }
            >
              <Icon />
              {label}
            </NavLink>
          ))}
        </div>

        <button
          className="nav-logout"
          onClick={() => {
            logout()
            navigate('/login')
          }}
        >
          Logout
        </button>
      </nav>

      <nav className="mobile-nav">
        <div className="mobile-nav-inner">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                'mobile-nav-item' + (isActive ? ' active' : '')
              }
            >
              <Icon />
              {label}
            </NavLink>
          ))}

          <button
            className="mobile-nav-item mobile-nav-logout"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            <IcLogOut />
            Out
          </button>
        </div>
      </nav>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/offers"
            element={
              <PrivateRoute>
                <Offers />
              </PrivateRoute>
            }
          />

          <Route
            path="/stores"
            element={
              <PrivateRoute>
                <Stores />
              </PrivateRoute>
            }
          />

          <Route
            path="/support"
            element={
              <PrivateRoute>
                <Support />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}import { BrowserRouter, Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Offers from './pages/Offers'
import Stores from './pages/Stores'
import Support from './pages/Support'
import './index.css'

/* ── Icons ─────────────────────────── */
const IcHome = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>

const IcTag = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/></svg>

const IcMap = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/></svg>

const IcHeadset = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0118 0v6"/></svg>

const IcLogOut = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/></svg>

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', Icon: IcHome },
  { to: '/offers', label: 'Offers', Icon: IcTag },
  { to: '/stores', label: 'Stores', Icon: IcMap },
  { to: '/support', label: 'Support', Icon: IcHeadset },
]

function Nav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  return (
    <>
      <nav className="nav">
        <div className="nav-logo">
          SAVO<span>mart</span>
        </div>

        <div className="nav-links">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' active' : '')
              }
            >
              <Icon />
              {label}
            </NavLink>
          ))}
        </div>

        <button
          className="nav-logout"
          onClick={() => {
            logout()
            navigate('/login')
          }}
        >
          Logout
        </button>
      </nav>

      <nav className="mobile-nav">
        <div className="mobile-nav-inner">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                'mobile-nav-item' + (isActive ? ' active' : '')
              }
            >
              <Icon />
              {label}
            </NavLink>
          ))}

          <button
            className="mobile-nav-item mobile-nav-logout"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            <IcLogOut />
            Out
          </button>
        </div>
      </nav>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/offers"
            element={
              <PrivateRoute>
                <Offers />
              </PrivateRoute>
            }
          />

          <Route
            path="/stores"
            element={
              <PrivateRoute>
                <Stores />
              </PrivateRoute>
            }
          />

          <Route
            path="/support"
            element={
              <PrivateRoute>
                <Support />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}