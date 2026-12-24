import { ArrowNE, StarSparkle } from './Icons.jsx'

export default function Navigation({ onLogin }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="wordmark" href="#" aria-label="MediTutor home">
          <span className="brand-mark">
            <StarSparkle size={16} fill="#100E17" />
          </span>
          <span className="wordmark-text">MediTutor</span>
        </a>
        <nav className="nav-links" aria-label="Primary" />
        <button type="button" className="login-button" onClick={onLogin} aria-haspopup="dialog">
          Login <ArrowNE size={13} />
        </button>
      </div>
      <div className="nav-divider" />
    </header>
  )
}
