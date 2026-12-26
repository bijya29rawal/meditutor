import { ArrowNE, StarSparkle } from './Icons.jsx'

export default function Navigation({ user, onLogin, onSignOut }) {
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
        {user ? (
          <div className="nav-account">
            <span className="nav-avatar" aria-hidden="true">
              {(user.user_metadata?.full_name || user.email || 'S').trim().charAt(0).toUpperCase()}
            </span>
            <span className="nav-user" title={user.email}>
              {user.email}
            </span>
            <button type="button" className="nav-signout" onClick={onSignOut}>
              Sign out <ArrowNE size={13} />
            </button>
          </div>
        ) : (
          <button type="button" className="login-button" onClick={onLogin} aria-haspopup="dialog">
            Login <ArrowNE size={13} />
          </button>
        )}
      </div>
      <div className="nav-divider" />
    </header>
  )
}
