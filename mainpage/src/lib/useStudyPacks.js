import { useCallback, useEffect, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import {
  fetchProgress,
  fetchSavedPackIds,
  fetchStudyPacks,
  savePack,
  unsavePack,
  upsertProgress,
} from './studyPacks'

// Loads the public pack catalogue plus the signed-in user's saved packs and
// progress. Anonymous visitors get the catalogue only.
export function useStudyPacks() {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [packs, setPacks] = useState([])
  const [savedIds, setSavedIds] = useState(() => new Set())
  const [progress, setProgress] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    const load = async () => {
      try {
        const catalogue = await fetchStudyPacks()
        let saved = []
        let progressRows = []
        if (userId) {
          ;[saved, progressRows] = await Promise.all([
            fetchSavedPackIds(userId),
            fetchProgress(userId),
          ])
        }
        if (!active) return
        setPacks(catalogue)
        setSavedIds(new Set(saved))
        setProgress(Object.fromEntries(progressRows.map((r) => [r.pack_id, r])))
      } catch (err) {
        if (active) setError(err)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [userId])

  const toggleSaved = useCallback(
    async (packId) => {
      if (!userId) throw new Error('Log in to save study packs.')
      const isSaved = savedIds.has(packId)
      // Optimistic update, rolled back on failure
      setSavedIds((prev) => {
        const next = new Set(prev)
        isSaved ? next.delete(packId) : next.add(packId)
        return next
      })
      try {
        if (isSaved) await unsavePack(userId, packId)
        else await savePack(userId, packId)
      } catch (err) {
        setSavedIds((prev) => {
          const next = new Set(prev)
          isSaved ? next.add(packId) : next.delete(packId)
          return next
        })
        throw err
      }
    },
    [userId, savedIds]
  )

  const updateProgress = useCallback(
    async (packId, { progressPct, lastPage }) => {
      if (!userId) throw new Error('Log in to track progress.')
      await upsertProgress(userId, packId, { progressPct, lastPage })
      setProgress((prev) => ({
        ...prev,
        [packId]: {
          pack_id: packId,
          progress_pct: progressPct,
          last_page: lastPage,
          updated_at: new Date().toISOString(),
        },
      }))
    },
    [userId]
  )

  return { packs, savedIds, progress, loading, error, toggleSaved, updateProgress }
}
