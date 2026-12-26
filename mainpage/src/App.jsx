import { useState } from 'react'
import { AuthProvider, useAuth } from './lib/AuthContext.jsx'
import MainPage from './MainPage.jsx'
import Dashboard from './components/Dashboard.jsx'
import LoginModal from './components/LoginModal.jsx'
import { StarSparkle } from './components/Icons.jsx'

function AppShell() {
  const { user, loading } = useAuth()
  const [loginOpen, setLoginOpen] = useState(false)

  // Wait for the saved Supabase session before choosing a view, so a signed-in
  // user never sees a flash of the logged-out landing page on refresh.
  if (loading) {
    return (
      <div className="page auth-loading">
        <span className="brand-mark">
          <StarSparkle size={16} fill="#100E17" />
        </span>
        <span className="auth-loading-label">Loading your study desk&hellip;</span>
      </div>
    )
  }

  return (
    <>
      {user ? <Dashboard /> : <MainPage onLogin={() => setLoginOpen(true)} />}
      {/* Kept mounted across the login → dashboard transition so the success
          state finishes before the modal closes. */}
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}
