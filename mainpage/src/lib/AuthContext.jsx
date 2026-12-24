import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from './supabaseClient'

const AuthContext = createContext(null)

// Wraps the app and exposes the current Supabase auth session plus
// sign-in / sign-up / sign-out / password-reset helpers.
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setUser(data.session?.user ?? null)
      setLoading(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setUser(nextSession?.user ?? null)
    })

    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const value = useMemo(
    () => ({
      session,
      user,
      loading,
      async signIn(email, password) {
        return supabase.auth.signInWithPassword({ email, password })
      },
      async signUp(email, password, fullName) {
        return supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        })
      },
      async signOut() {
        return supabase.auth.signOut()
      },
      async resetPassword(email) {
        return supabase.auth.resetPasswordForEmail(email)
      },
    }),
    [session, user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an <AuthProvider>.')
  return ctx
}
