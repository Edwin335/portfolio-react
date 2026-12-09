import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

// Iniciar sesión con correo y contraseña
export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) throw error
}

// Cerrar la sesión actual
export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut()

  if (error) throw error
}

// Escuchar cambios de sesión. Devuelve la función para cancelar la suscripción.
export function onAuthStateChange(
  callback: (session: Session | null) => void,
): () => void {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session)
  })

  return () => subscription.unsubscribe()
}
