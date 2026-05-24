import { BrowserRouter, Routes, Route, Navigate, NavLink, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Offers from './pages/Offers'
import Stores from './pages/Stores'
import Support from './pages/Support'
import './index.css'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function Nav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  if (!user) return null

  return (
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
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/offers" element={<PrivateRoute><Offers /></PrivateRoute>} />
          <Route path="/stores" element={<PrivateRoute><Stores /></PrivateRoute>} />
          <Route path="/support" element={<PrivateRoute><Support /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
