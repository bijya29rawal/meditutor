import { useEffect, useState } from 'react'
import { ArrowRight, Check, CloseIcon, EyeIcon, StarSparkle } from './Icons.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginModal({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'success'

  // Reset transient state each time the popup opens
  useEffect(() => {
    if (open) {
      setErrors({})
      setStatus('idle')
      setPassword('')
      setShowPassword(false)
    }
  }, [open])

  // Escape to close + lock page scroll while open
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // No backend yet — show a success state, then close.
    setStatus('success')
    window.setTimeout(() => {
      setStatus('idle')
      onClose()
    }, 1600)
  }

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="login-overlay" onClick={handleOverlayClick}>
      <div
        className="login-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
      >
        <button type="button" className="login-close" onClick={onClose} aria-label="Close login dialog">
          <CloseIcon size={12} />
        </button>

        {status === 'success' ? (
          <div className="login-success">
            <span className="login-success-mark">
              <Check size={26} color="#100E17" strokeWidth={2.4} />
            </span>
            <h2 className="login-success-title">You&rsquo;re in!</h2>
            <p className="login-success-copy">Loading your study packs&hellip;</p>
          </div>
        ) : (
          <>
            <span className="login-badge">
              <StarSparkle size={12} fill="#D4FF3F" />
              STUDENT LOGIN
            </span>

            <h2 id="login-title" className="login-title">
              Welcome <span className="login-title-accent">back.</span>
            </h2>
            <p className="login-subtitle">
              Log in to save notes, track study packs, and pick up where you left off.
            </p>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="login-field">
                <label className="login-label" htmlFor="login-email">EMAIL</label>
                <input
                  id="login-email"
                  type="email"
                  className={`login-input${errors.email ? ' login-input-error' : ''}`}
                  placeholder="you@college.edu"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoFocus
                />
                {errors.email && <span className="login-error">{errors.email}</span>}
              </div>

              <div className="login-field">
                <div className="login-label-row">
                  <label className="login-label" htmlFor="login-password">PASSWORD</label>
                  <button type="button" className="login-forgot" onClick={() => {}}>
                    Forgot password?
                  </button>
                </div>
                <div className="login-password-wrap">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`login-input${errors.password ? ' login-input-error' : ''}`}
                    placeholder="••••••••"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    className="login-eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <EyeIcon size={18} open={showPassword} />
                  </button>
                </div>
                {errors.password && <span className="login-error">{errors.password}</span>}
              </div>

              <button type="submit" className="login-submit">
                Log in <ArrowRight size={15} color="#100E17" />
              </button>
            </form>

            <div className="login-divider">
              <span className="login-divider-line" />
              <span className="login-divider-text">OR</span>
              <span className="login-divider-line" />
            </div>

            <p className="login-footer">
              New to MediTutor?{' '}
              <button type="button" className="login-create" onClick={() => {}}>
                Create an account
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
