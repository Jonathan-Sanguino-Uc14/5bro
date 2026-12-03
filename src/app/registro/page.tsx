import type { Metadata } from 'next'
import { AuthForm } from '@/components/site/AuthForm'
import { SiteChrome } from '@/components/site/SiteChrome'

export const metadata: Metadata = { title: 'Crea tu cuenta de 5Bro' }

export default function RegisterPage() {
  return <SiteChrome><AuthForm register /></SiteChrome>
}
