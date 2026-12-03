import type { Metadata } from 'next'
import { SiteChrome } from '@/components/site/SiteChrome'

export const metadata: Metadata = { title: 'Términos de uso de 5Bro' }

export default function TermsPage() {
  return <SiteChrome><section className="site-width site-section site-prose">
    <h1>Términos de uso</h1>
    <p>5Bro te permite llevar el registro operativo de tu negocio. Usa una cuenta propia y protege tu contraseña.</p>
    <h2>Registros y métricas</h2>
    <p>Los indicadores dependen de los registros que ingreses. El balance estimado y las respuestas del asistente son herramientas de consulta. Verifica las cifras antes de usarlas para tomar decisiones.</p>
    <h2>Aplicación para Android</h2>
    <p>Descarga el instalador desde el enlace publicado en la página de descarga de 5Bro.</p>
  </section></SiteChrome>
}
