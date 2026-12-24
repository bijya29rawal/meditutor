import { supabase } from './supabaseClient'

// Data-access helpers for study packs, saved packs, and per-pack progress.
// Row-level security in Supabase limits saved_packs and pack_progress to the
// signed-in user; study_packs is publicly readable.

export async function fetchStudyPacks() {
  const { data, error } = await supabase
    .from('study_packs')
    .select('id, slug, title, series, subject, description, page_count, difficulty, tags')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}

export async function fetchSavedPackIds(userId) {
  const { data, error } = await supabase
    .from('saved_packs')
    .select('pack_id')
    .eq('user_id', userId)
  if (error) throw error
  return data.map((row) => row.pack_id)
}

export async function savePack(userId, packId) {
  const { error } = await supabase
    .from('saved_packs')
    .upsert({ user_id: userId, pack_id: packId }, { onConflict: 'user_id,pack_id' })
  if (error) throw error
}

export async function unsavePack(userId, packId) {
  const { error } = await supabase
    .from('saved_packs')
    .delete()
    .eq('user_id', userId)
    .eq('pack_id', packId)
  if (error) throw error
}

export async function fetchProgress(userId) {
  const { data, error } = await supabase
    .from('pack_progress')
    .select('pack_id, progress_pct, last_page, updated_at')
    .eq('user_id', userId)
  if (error) throw error
  return data
}

export async function upsertProgress(userId, packId, { progressPct, lastPage }) {
  const { error } = await supabase.from('pack_progress').upsert(
    {
      user_id: userId,
      pack_id: packId,
      progress_pct: Math.min(100, Math.max(0, Math.round(progressPct))),
      last_page: Math.max(0, Math.round(lastPage)),
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,pack_id' }
  )
  if (error) throw error
}
