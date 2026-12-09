import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'

import { AuthContext } from './authContext'
import { onAuthStateChange, signIn, signOut } from '../services/authService'

interface AuthProviderProps {
  children: ReactNode
}

// Mantiene la sesión de Supabase en un solo lugar para toda la zona administrativa.
function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChange((currentSession) => {
      setSession(currentSession)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const value = useMemo(
    () => ({ session, loading, signIn, signOut }),
    [session, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
