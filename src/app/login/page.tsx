import type { Metadata } from 'next'
import { AuthForm } from '@/components/site/AuthForm'
import { SiteChrome } from '@/components/site/SiteChrome'

export const metadata: Metadata = { title: 'Inicia sesión en 5Bro' }

export default function LoginPage() {
  return <SiteChrome><AuthForm /></SiteChrome>
}
