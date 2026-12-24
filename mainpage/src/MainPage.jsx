import { useState } from 'react'
import { AuthProvider, useAuth } from './lib/AuthContext.jsx'
import Navigation from './components/Navigation.jsx'
import HeroIntro from './components/HeroIntro.jsx'
import StudyPackIllustration from './components/StudyPackIllustration.jsx'
import ShortcutsStrip from './components/ShortcutsStrip.jsx'
import LoginModal from './components/LoginModal.jsx'

function MainPageInner() {
  const [loginOpen, setLoginOpen] = useState(false)
  const { user, signOut } = useAuth()

  return (
    <div className="page">
      <Navigation user={user} onLogin={() => setLoginOpen(true)} onSignOut={signOut} />
      <section className="hero">
        <div className="hero-columns">
          <HeroIntro />
          <StudyPackIllustration />
        </div>
      </section>
      <ShortcutsStrip />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  )
}

export default function MainPage() {
  return (
    <AuthProvider>
      <MainPageInner />
    </AuthProvider>
  )
}
