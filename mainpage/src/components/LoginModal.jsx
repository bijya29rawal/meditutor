import { useEffect, useState } from 'react'
import { ArrowRight, Check, CloseIcon, EyeIcon, StarSparkle } from './Icons.jsx'
import { useAuth } from '../lib/AuthContext.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginModal({ open, onClose }) {
  const { signIn, signUp, resetPassword } = useAuth()
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'reset'

  // Reset transient state each time the popup opens
  useEffect(() => {
    if (open) {
      setMode('signin')
      setErrors({})
      setFormError('')
      setStatus('idle')
      setPassword('')
      setFullName('')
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

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (mode === 'signup' && fullName.trim().length < 1) {
      nextErrors.fullName = 'Enter your name.'
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    try {
      if (mode === 'signin') {
        const { error } = await signIn(email.trim(), password)
        if (error) throw error
      } else {
        const { data, error } = await signUp(email.trim(), password, fullName.trim())
        if (error) throw error
        // If email confirmation is required, there is no active session yet.
        if (!data.session) {
          setStatus('idle')
          setFormError('Account created! Check your email to confirm, then log in.')
          setPassword('')
          return
        }
      }
      setStatus('success')
      window.setTimeout(() => {
        setStatus('idle')
        onClose()
      }, 1600)
    } catch (err) {
      setStatus('idle')
      setFormError(err?.message || 'Something went wrong. Please try again.')
    }
  }

  const handleForgot = async (event) => {
    event.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setErrors((prev) => ({ ...prev, email: 'Enter your email to reset your password.' }))
      return
    }
    setStatus('submitting')
    const { error } = await resetPassword(email.trim())
    setStatus('reset')
    if (error) {
      setStatus('idle')
      setFormError(error.message)
    }
  }

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const isSignup = mode === 'signup'
  const submitting = status === 'submitting'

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
              {isSignup ? 'STUDENT SIGN-UP' : 'STUDENT LOGIN'}
            </span>

            <h2 id="login-title" className="login-title">
              {isSignup ? (
                <>
                  Join <span className="login-title-accent">MediTutor.</span>
                </>
              ) : (
                <>
                  Welcome <span className="login-title-accent">back.</span>
                </>
              )}
            </h2>
            <p className="login-subtitle">
              {isSignup
                ? 'Create an account to save notes and track your study packs.'
                : 'Log in to save notes, track study packs, and pick up where you left off.'}
            </p>

            {status === 'reset' ? (
              <div className="login-success">
                <span className="login-success-mark">
                  <Check size={26} color="#100E17" strokeWidth={2.4} />
                </span>
                <h2 className="login-success-title">Check your inbox</h2>
                <p className="login-success-copy">
                  We sent a password reset link to {email || 'your email'}.
                </p>
              </div>
            ) : (
              <form className="login-form" onSubmit={handleSubmit} noValidate>
                {isSignup && (
                  <div className="login-field">
                    <label className="login-label" htmlFor="login-name">NAME</label>
                    <input
                      id="login-name"
                      type="text"
                      className={`login-input${errors.fullName ? ' login-input-error' : ''}`}
                      placeholder="Ada Lovelace"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                    />
                    {errors.fullName && <span className="login-error">{errors.fullName}</span>}
                  </div>
                )}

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
                    {!isSignup && (
                      <button type="button" className="login-forgot" onClick={handleForgot}>
                        Forgot password?
                      </button>
                    )}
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

                {formError && <p className="login-form-error">{formError}</p>}

                <button type="submit" className="login-submit" disabled={submitting}>
                  {submitting ? 'Working…' : isSignup ? 'Create account' : 'Log in'}{' '}
                  {!submitting && <ArrowRight size={15} color="#100E17" />}
                </button>
              </form>
            )}

            <div className="login-divider">
              <span className="login-divider-line" />
              <span className="login-divider-text">OR</span>
              <span className="login-divider-line" />
            </div>

            <p className="login-footer">
              {isSignup ? (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    className="login-create"
                    onClick={() => setMode('signin')}
                  >
                    Log in
                  </button>
                </>
              ) : (
                <>
                  New to MediTutor?{' '}
                  <button
                    type="button"
                    className="login-create"
                    onClick={() => setMode('signup')}
                  >
                    Create an account
                  </button>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
