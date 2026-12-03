'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import { getProfile } from '@/lib/data/profiles'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Skeleton } from '@/components/ui/skeleton'
import type { Profile } from '@/types'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, session, loading } = useAuth()
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [validation, setValidation] = useState<{ token: string; valid: boolean } | null>(null)
  const token = session?.access_token
  const valid = !!token && validation?.token === token && validation.valid
  const invalid = !!token && validation?.token === token && !validation.valid

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login/')
    }
  }, [loading, user, router])

  useEffect(() => {
    if (!token) return
    let active = true
    void createClient().auth.getUser(token).then(({ data, error }) => {
      if (active) setValidation({ token, valid: !error && data.user?.id === user?.id })
    }).catch(() => {
      if (active) setValidation({ token, valid: false })
    })
    return () => { active = false }
  }, [token, user?.id])

  useEffect(() => {
    if (!user || !valid) return
    let active = true
    void getProfile(user.id).then((result) => {
      if (active) setProfile(result)
    })
    return () => { active = false }
  }, [user, valid])

  if (invalid) {
    return <main className="min-h-screen grid place-content-center gap-3 p-6">
      <p role="alert">No se pudo validar la sesión.</p>
      <button type="button" className="underline" onClick={() => window.location.reload()}>Reintentar</button>
      <button type="button" className="underline" onClick={async () => {
        await createClient().auth.signOut({ scope: 'local' })
        router.replace('/login/')
      }}>Volver a iniciar sesión</button>
    </main>
  }

  if (loading || !user || !valid) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Skeleton className="h-8 w-48" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        businessName={profile?.id === user.id ? profile.business_name : null}
        userEmail={user.email ?? null}
      />
      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-56 shrink-0 border-r min-h-[calc(100vh-3.5rem)]">
          <Sidebar />
        </aside>
        {/* Main content */}
        <main className="flex-1 min-w-0 p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}
