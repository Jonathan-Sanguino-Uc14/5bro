'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/lib/auth/AuthProvider'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AuthForm({ register = false }: { register?: boolean }) {
  const { signIn, signUp, user, loading } = useAuth()
  const router = useRouter()
  const [error, setError] = useState('')
  const [confirmation, setConfirmation] = useState(false)
  const [pending, setPending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const title = register ? 'Crea tu cuenta' : 'Inicia sesión'
  const passwordAction = showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'

  useEffect(() => {
    if (!loading && user) router.replace('/dashboard')
  }, [loading, user, router])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email') ?? '').trim()
    const password = String(data.get('password') ?? '')
    const business = String(data.get('business') ?? '').trim()
    if (register && !business) {
      setError('Escribe el nombre de tu negocio.')
      return
    }

    setPending(true)
    setError('')
    try {
      if (register) {
        const result = await signUp(email, password, business)
        if (result.error) setError(result.error)
        else if (result.confirmation) setConfirmation(true)
        else router.replace('/dashboard')
      } else {
        const result = await signIn(email, password)
        if (result.error) setError(result.error)
        else router.replace('/dashboard')
      }
    } catch {
      setError('No se pudo conectar con el servicio. Inténtalo de nuevo.')
    } finally {
      setPending(false)
    }
  }

  return <section className="site-section site-auth">
    <h1>{title}</h1>
    <p className="site-lede mb-6">{register ? 'Usa esta cuenta en 5Bro para Android y en el dashboard.' : 'Usa el mismo correo y contraseña de la app móvil.'}</p>
    <Card className="site-auth-card">
      <CardContent>
        {confirmation ? <p role="status">Revisa tu correo y confirma tu cuenta para continuar.</p> :
          <form onSubmit={submit} className="space-y-4">
            {register && <div className="space-y-2">
              <Label htmlFor="business">Nombre del negocio</Label>
              <Input id="business" name="business" autoComplete="organization" maxLength={100} required />
            </div>}
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="site-auth-password">
                <Input id="password" name="password" type={showPassword ? 'text' : 'password'}
                  minLength={register ? 6 : undefined} spellCheck={false} autoCapitalize="none"
                  autoComplete={register ? 'new-password' : 'current-password'} required />
                <Button type="button" variant="ghost" aria-label={passwordAction}
                  aria-controls="password" title={passwordAction}
                  onClick={() => setShowPassword(visible => !visible)}>
                  {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </Button>
              </div>
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="site-auth-submit w-full min-h-11" disabled={loading || pending || !!user}>
              {pending ? 'Procesando…' : register ? 'Crear cuenta' : 'Entrar'}
            </Button>
          </form>}
        <Link className="site-text-link inline-block mt-5 text-sm" href={register ? '/login' : '/registro'}>
          {register ? 'Ya tengo una cuenta' : 'Crear una cuenta'}
        </Link>
      </CardContent>
    </Card>
  </section>
}
