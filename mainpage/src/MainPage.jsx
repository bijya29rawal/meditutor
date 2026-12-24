import { useState } from 'react'
import Navigation from './components/Navigation.jsx'
import HeroIntro from './components/HeroIntro.jsx'
import StudyPackIllustration from './components/StudyPackIllustration.jsx'
import ShortcutsStrip from './components/ShortcutsStrip.jsx'
import LoginModal from './components/LoginModal.jsx'

export default function MainPage() {
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <div className="page">
      <Navigation onLogin={() => setLoginOpen(true)} />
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
