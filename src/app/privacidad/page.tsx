import type { Metadata } from 'next'
import { SiteChrome } from '@/components/site/SiteChrome'

export const metadata: Metadata = { title: 'Privacidad de 5Bro' }

export default function PrivacyPage() {
  return <SiteChrome><section className="site-width site-section site-prose">
    <h1>Privacidad</h1>
    <p>5Bro usa tu correo para gestionar el acceso a tu cuenta. Los productos, insumos, ventas y gastos que registras se almacenan en Supabase para que puedas consultarlos desde la app y el dashboard.</p>
    <h2>Asistente</h2>
    <p>Cuando haces una consulta, el servicio usa tu pregunta y el historial reciente para responder. Puede consultar datos de tu negocio para elaborar la respuesta. El asistente utiliza Gemini y opera en modo de solo lectura.</p>
    <h2>Sesión y preferencias</h2>
    <p>El navegador conserva la sesión y la preferencia de tema. Puedes cerrar la sesión desde el menú del dashboard.</p>
  </section></SiteChrome>
}
