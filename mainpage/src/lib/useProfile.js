import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

// Loads the signed-in user's own profile row (RLS limits this to the owner).
// The trigger on auth.users creates a profile at signup, but we fall back
// gracefully if the row is missing.
export function useProfile(userId) {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    if (!userId) {
      setProfile(null)
      return
    }
    let active = true
    supabase
      .from('profiles')
      .select('full_name, email, semester, role')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (active) setProfile(data ?? null)
      })
      .catch(() => {
        // Greeting still works from user metadata / email when profile is unavailable.
      })
    return () => {
      active = false
    }
  }, [userId])

  return profile
}
