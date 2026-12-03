'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { createClient, supabaseConfigured } from '@/lib/supabase/client'

interface AuthContextValue {
  session: Session | null
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signUp: (email: string, password: string, business: string) => Promise<{ error: string | null; confirmation: boolean }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(supabaseConfigured)

  useEffect(() => {
    if (!supabaseConfigured) return
    const supabase = createClient()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signIn(email: string, password: string): Promise<{ error: string | null }> {
    if (!supabaseConfigured) return { error: 'El acceso todavía no está configurado.' }
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      if (error.message.toLowerCase().includes('invalid')) {
        return { error: 'Email o contraseña incorrectos.' }
      }
      return { error: 'Error al iniciar sesión. Intenta nuevamente.' }
    }
    return { error: null }
  }

  async function signOut(): Promise<void> {
    const supabase = createClient()
    await supabase.auth.signOut()
  }

  async function signUp(email: string, password: string, business: string) {
    if (!supabaseConfigured) return { error: 'El registro todavía no está configurado.', confirmation: false }
    const supabase = createClient()
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { business_name: business },
        emailRedirectTo: `${window.location.origin}${basePath}/login/`,
      },
    })
    if (error) return { error: 'No se pudo crear la cuenta. Revisa el correo y los requisitos de la contraseña.', confirmation: false }
    return { error: null, confirmation: !data.session }
  }

  return (
    <AuthContext.Provider
      value={{ session, user: session?.user ?? null, loading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
