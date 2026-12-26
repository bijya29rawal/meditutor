import Navigation from './components/Navigation.jsx'
import HeroIntro from './components/HeroIntro.jsx'
import StudyPackIllustration from './components/StudyPackIllustration.jsx'
import ShortcutsStrip from './components/ShortcutsStrip.jsx'

export default function MainPage({ onLogin }) {
  return (
    <div className="page">
      <Navigation user={null} onLogin={onLogin} />
      <section className="hero">
        <div className="hero-columns">
          <HeroIntro />
          <StudyPackIllustration />
        </div>
      </section>
      <ShortcutsStrip />
    </div>
  )
}
