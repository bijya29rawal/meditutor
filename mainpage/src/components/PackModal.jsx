import { useEffect, useState } from 'react'
import { ArrowRight, Check, CloseIcon, StarSparkle } from './Icons.jsx'

export default function PackModal({
  pack,
  saved,
  progress,
  onClose,
  onToggleSaved,
  onUpdateProgress,
}) {
  const [lastPage, setLastPage] = useState(1)
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [confirmation, setConfirmation] = useState('')

  useEffect(() => {
    if (!pack) return
    setLastPage(Math.min(pack.page_count, Math.max(1, progress?.last_page ?? 1)))
    setActionError('')
    setConfirmation('')
  }, [pack, progress])

  useEffect(() => {
    if (!pack) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [pack, onClose])

  if (!pack) return null

  const pageCount = pack.page_count || 1
  const clampedPage = Math.min(pageCount, Math.max(1, lastPage))
  const progressPct = Math.round((clampedPage / pageCount) * 100)

  const recordProgress = async (page, message) => {
    setBusy(true)
    setActionError('')
    setConfirmation('')
    try {
      await onUpdateProgress(pack.id, {
        progressPct: Math.round((page / pageCount) * 100),
        lastPage: page,
      })
      setLastPage(page)
      setConfirmation(message)
    } catch (err) {
      setActionError(err?.message || 'Could not save your progress. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const handleSaveToggle = async () => {
    setActionError('')
    try {
      await onToggleSaved(pack.id)
    } catch (err) {
      setActionError(err?.message || 'Could not update your saved packs.')
    }
  }

  return (
    <div className="login-overlay" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div
        className="pack-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pack-modal-title"
      >
        <button type="button" className="login-close" onClick={onClose} aria-label="Close study pack">
          <CloseIcon size={12} />
        </button>

        <span className="login-badge">
          <StarSparkle size={12} fill="#D4FF3F" />
          STUDY PACK / {pack.subject.toUpperCase()}
        </span>

        <h2 id="pack-modal-title" className="pack-modal-title">{pack.title}</h2>
        <p className="pack-modal-series">
          {pack.series} &middot; {pageCount} {pageCount === 1 ? 'page' : 'pages'} &middot; {pack.difficulty}
        </p>
        <p className="pack-modal-description">{pack.description}</p>

        {pack.tags?.length > 0 && (
          <div className="pack-tags">
            {pack.tags.map((tag) => (
              <span key={tag} className="pack-tag">{tag}</span>
            ))}
          </div>
        )}

        <div className="pack-modal-divider" />

        <div className="pack-progress-head">
          <span className="dash-eyebrow">YOUR PLACE IN THIS PACK</span>
          <span className="pack-progress-value">{progressPct}%</span>
        </div>
        <div className="pack-progress-track" aria-hidden="true">
          <span className="pack-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="pack-page-picker" role="group" aria-label="Choose current page">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`pack-page-pill${clampedPage === page ? ' is-current' : ''}`}
              aria-pressed={clampedPage === page}
              onClick={() => setLastPage(page)}
              disabled={busy}
            >
              {String(page).padStart(2, '0')}
            </button>
          ))}
        </div>

        <p className="pack-modal-note">
          Notes for this pack are being prepared. Pick the page you&rsquo;re on to keep
          your progress synced across visits.
        </p>

        {actionError && <p className="login-form-error">{actionError}</p>}
        {confirmation && (
          <p className="pack-confirmation">
            <Check size={12} color="#100E17" strokeWidth={2} /> {confirmation}
          </p>
        )}

        <div className="pack-modal-actions">
          <button
            type="button"
            className="pack-save-action"
            onClick={handleSaveToggle}
            disabled={busy}
          >
            {saved ? <Check size={12} color="#100E17" /> : <StarSparkle size={12} fill="#FF91CB" />}
            {saved ? 'Saved' : 'Save pack'}
          </button>
          <button
            type="button"
            className="login-submit pack-submit"
            onClick={() => recordProgress(clampedPage, 'Progress saved.')}
            disabled={busy}
          >
            {busy ? 'Saving…' : 'Save progress'} <ArrowRight size={15} color="#100E17" />
          </button>
        </div>

        {clampedPage < pageCount && (
          <button
            type="button"
            className="pack-complete-link"
            onClick={() => recordProgress(pageCount, 'Marked as complete.')}
            disabled={busy}
          >
            Mark pack complete
          </button>
        )}
      </div>
    </div>
  )
}
