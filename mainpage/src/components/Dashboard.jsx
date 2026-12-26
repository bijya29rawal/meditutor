import { useMemo, useState } from 'react'
import { useAuth } from '../lib/AuthContext.jsx'
import { useProfile } from '../lib/useProfile.js'
import { useStudyPacks } from '../lib/useStudyPacks.js'
import Navigation from './Navigation.jsx'
import ShortcutsStrip from './ShortcutsStrip.jsx'
import PackModal from './PackModal.jsx'
import { ArrowNE, ArrowRight, Bolt, Check, Magnifier, StarSparkle } from './Icons.jsx'

const TABS = [
  { id: 'all', label: 'All packs' },
  { id: 'saved', label: 'Saved' },
  { id: 'progress', label: 'In progress' },
]

function displayName(user, profile) {
  const fullName = profile?.full_name?.trim()
  if (fullName) return fullName.split(/\s+/)[0]
  const emailName = user?.email?.split('@')[0]
  if (emailName) return emailName.replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return 'Student'
}

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const profile = useProfile(user?.id)
  const {
    packs,
    savedIds,
    progress,
    loading,
    error,
    toggleSaved,
    updateProgress,
  } = useStudyPacks()

  const [tab, setTab] = useState('all')
  const [subject, setSubject] = useState('All')
  const [query, setQuery] = useState('')
  const [activePackId, setActivePackId] = useState(null)
  const [notice, setNotice] = useState('')

  const firstName = displayName(user, profile)
  const subjects = useMemo(
    () => ['All', ...Array.from(new Set(packs.map((p) => p.subject))).sort()],
    [packs]
  )

  const stats = useMemo(() => {
    const rows = Object.values(progress)
    const started = rows.filter((row) => row.progress_pct > 0)
    const average = started.length
      ? Math.round(started.reduce((sum, row) => sum + row.progress_pct, 0) / started.length)
      : 0
    return {
      packs: packs.length,
      saved: savedIds.size,
      started: started.length,
      average,
    }
  }, [packs, savedIds, progress])

  const focusPack = useMemo(() => {
    const started = packs
      .filter((p) => (progress[p.id]?.progress_pct ?? 0) > 0)
      .sort((a, b) => (progress[b.id]?.updated_at || '').localeCompare(progress[a.id]?.updated_at || ''))
    return started[0] ?? packs[0] ?? null
  }, [packs, progress])

  const visiblePacks = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return packs.filter((pack) => {
      if (tab === 'saved' && !savedIds.has(pack.id)) return false
      if (tab === 'progress' && (progress[pack.id]?.progress_pct ?? 0) <= 0) return false
      if (subject !== 'All' && pack.subject !== subject) return false
      if (!needle) return true
      const haystack = [
        pack.title,
        pack.subject,
        pack.series,
        pack.description,
        ...(pack.tags ?? []),
      ].join(' ').toLowerCase()
      return haystack.includes(needle)
    })
  }, [packs, tab, subject, query, savedIds, progress])

  const activePack = packs.find((p) => p.id === activePackId) ?? null

  const handleToggleSaved = async (packId) => {
    setNotice('')
    try {
      await toggleSaved(packId)
    } catch (err) {
      setNotice(err?.message || 'Could not update your saved packs.')
    }
  }

  const handleUpdateProgress = async (packId, values) => {
    setNotice('')
    await updateProgress(packId, values)
  }

  return (
    <div className="page dash-page">
      <Navigation user={user} onSignOut={signOut} />

      <section className="dash-hero">
        <div className="dash-hero-inner">
          <div className="dash-hero-copy">
            <span className="club-badge">
              <StarSparkle size={12} fill="#D4FF3F" />
              YOUR STUDY DESK
            </span>

            <h1 className="dash-headline">
              <span className="headline-white">Welcome back, {firstName}.</span>
              <span className="headline-lime">More studying.</span>
            </h1>

            <p className="intro-copy">
              Your saved packs, your progress, and clear notes for every course —
              all in one place.
            </p>

            <div className="dash-stats" aria-label="Your study summary">
              <div className="dash-stat">
                <span className="dash-stat-value">{stats.packs}</span>
                <span className="dash-stat-label">STUDY PACKS</span>
              </div>
              <div className="dash-stat">
                <span className="dash-stat-value">{stats.saved}</span>
                <span className="dash-stat-label">SAVED</span>
              </div>
              <div className="dash-stat">
                <span className="dash-stat-value">{stats.average}%</span>
                <span className="dash-stat-label">AVG PROGRESS</span>
              </div>
            </div>
          </div>

          {focusPack && (
            <aside className="dash-focus" aria-label="Up next">
              <div className="dash-focus-grid" />
              <span className="dash-focus-kicker">
                <Bolt size={13} color="#100E17" />
                {stats.started > 0 ? 'PICK UP WHERE YOU LEFT OFF' : 'START HERE'}
              </span>
              <div className="dash-focus-card">
                <span className="dash-focus-series">{focusPack.series}</span>
                <span className="dash-focus-title">{focusPack.title}</span>
                <span className="dash-focus-sub">{focusPack.description}</span>
                <div className="dash-focus-bottom">
                  <span className="dash-focus-pages">
                    01&#8211;{String(focusPack.page_count).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className="dash-focus-open"
                    onClick={() => setActivePackId(focusPack.id)}
                  >
                    Open notes <ArrowNE size={12} />
                  </button>
                </div>
              </div>
              <span className="dash-focus-sticker">
                <Check size={10} color="#100E17" />
                {savedIds.has(focusPack.id) ? 'SAVED!' : 'FINALS MODE'}
              </span>
              <span className="dash-focus-spark">
                <StarSparkle size={30} fill="#D4FF3F" />
              </span>
              <span className="dash-focus-caption">FIG. 02 / YOUR SHELF</span>
            </aside>
          )}
        </div>
      </section>

      <section className="dash-library">
        <div className="dash-library-inner">
          <div className="dash-section-head">
            <div>
              <span className="dash-eyebrow">THE QUICK STUDY SERIES</span>
              <h2 className="dash-section-title">Your study packs<span className="dash-lime-dot">.</span></h2>
            </div>
            <div className="dash-tabs" role="tablist" aria-label="Filter study packs">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  className={`dash-tab${tab === item.id ? ' is-active' : ''}`}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="dash-toolbar">
            <form className="search-bar dash-search" role="search" onSubmit={(event) => event.preventDefault()}>
              <span className="search-symbol">
                <Magnifier size={22} color="#B69AFF" />
              </span>
              <input
                type="text"
                className="search-input"
                placeholder="Filter by subject, topic, or course"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Filter study packs"
              />
            </form>
            <span className="dash-count">{visiblePacks.length} {visiblePacks.length === 1 ? 'PACK' : 'PACKS'}</span>
          </div>

          {subjects.length > 1 && (
            <div className="dash-subjects" role="group" aria-label="Filter by subject">
              {subjects.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`dash-subject-chip${subject === item ? ' is-active' : ''}`}
                  aria-pressed={subject === item}
                  onClick={() => setSubject(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {notice && <p className="dash-notice" role="alert">{notice}</p>}
          {error && <p className="dash-notice" role="alert">Could not load your study packs: {error.message}</p>}

          {loading ? (
            <div className="pack-grid" aria-busy="true">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="pack-card pack-card-skeleton">
                  <span className="skeleton-line skeleton-short" />
                  <span className="skeleton-line skeleton-title" />
                  <span className="skeleton-line" />
                  <span className="skeleton-line skeleton-medium" />
                </div>
              ))}
            </div>
          ) : visiblePacks.length === 0 ? (
            <div className="dash-empty">
              <span className="dash-empty-mark"><StarSparkle size={22} fill="#D4FF3F" /></span>
              <h3>Nothing here yet.</h3>
              <p>
                {tab === 'saved'
                  ? 'Save a pack to keep it close for exam week.'
                  : tab === 'progress'
                    ? 'Open a pack and set your page to start tracking progress.'
                    : 'Try a different search or subject.'}
              </p>
              <button
                type="button"
                className="dash-empty-reset"
                onClick={() => { setTab('all'); setSubject('All'); setQuery('') }}
              >
                Show all packs
              </button>
            </div>
          ) : (
            <div className="pack-grid">
              {visiblePacks.map((pack) => {
                const row = progress[pack.id]
                const pct = row?.progress_pct ?? 0
                const isSaved = savedIds.has(pack.id)
                return (
                  <article key={pack.id} className="pack-card">
                    <div className="pack-card-top">
                      <span className="pack-subject">{pack.subject}</span>
                      <span className="pack-difficulty">{pack.difficulty}</span>
                    </div>
                    <h3 className="pack-title">{pack.title}</h3>
                    <p className="pack-description">{pack.description}</p>
                    <div className="pack-tags">
                      {(pack.tags ?? []).map((tag) => (
                        <span key={tag} className="pack-tag">{tag}</span>
                      ))}
                    </div>

                    <div className="pack-card-progress">
                      {pct > 0 ? (
                        <>
                          <div className="pack-progress-head">
                            <span className="dash-eyebrow">
                              PAGE {row.last_page} OF {pack.page_count}
                            </span>
                            <span className="pack-progress-value">{pct}%</span>
                          </div>
                          <div className="pack-progress-track" aria-hidden="true">
                            <span className="pack-progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </>
                      ) : (
                        <span className="pack-unstarted">
                          {pack.page_count} {pack.page_count === 1 ? 'page' : 'pages'} &middot; Not started
                        </span>
                      )}
                    </div>

                    <div className="pack-card-footer">
                      <button
                        type="button"
                        className={`pack-save-action${isSaved ? ' is-saved' : ''}`}
                        aria-pressed={isSaved}
                        onClick={() => handleToggleSaved(pack.id)}
                      >
                        {isSaved ? <Check size={11} color="#100E17" /> : <StarSparkle size={11} fill="#FF91CB" />}
                        {isSaved ? 'SAVED!' : 'Save'}
                      </button>
                      <button
                        type="button"
                        className="pack-open-button"
                        onClick={() => setActivePackId(pack.id)}
                      >
                        Open notes <ArrowRight size={14} color="#100E17" />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <ShortcutsStrip />

      <PackModal
        pack={activePack}
        saved={activePack ? savedIds.has(activePack.id) : false}
        progress={activePack ? progress[activePack.id] : null}
        onClose={() => setActivePackId(null)}
        onToggleSaved={handleToggleSaved}
        onUpdateProgress={handleUpdateProgress}
      />
    </div>
  )
}
