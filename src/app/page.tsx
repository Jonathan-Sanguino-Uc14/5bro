import Link from 'next/link'
import { ChartNoAxesCombined, Download, Monitor, Package, ReceiptText, Sparkles } from 'lucide-react'
import { ProductPreview } from '@/components/site/ProductPreview'
import { Reveal } from '@/components/site/Reveal'
import { SiteChrome } from '@/components/site/SiteChrome'

const features = [
  { icon: ReceiptText, title: 'Ventas y gastos', copy: 'Cobra desde Caja, registra gastos y consulta tus movimientos cuando los necesites.' },
  { icon: Package, title: 'Inventario y productos', copy: 'Revisa existencias, controla insumos y consulta qué productos necesitan reposición.' },
  { icon: ChartNoAxesCombined, title: 'Métricas de tu negocio', copy: 'Compara ventas y gastos por periodo y consulta tus métodos de pago desde el panel web.' },
]

const questions = [
  ['¿Necesito una cuenta distinta para cada dispositivo?', 'Usa el mismo correo y contraseña en la app y en el dashboard para consultar los registros de tu negocio.'],
  ['¿Puedo usar 5Bro desde mi computadora?', 'Sí. Ingresa al dashboard desde tu navegador para consultar tus métricas, inventario y operaciones.'],
  ['¿Cómo instalo 5Bro en Android?', 'En la página de descarga puedes comprobar la disponibilidad del APK y seguir las instrucciones de instalación.'],
  ['¿El asistente puede cambiar mis datos?', 'El asistente consulta tus registros en modo de solo lectura para responder preguntas sobre tu negocio.'],
]

export default function HomePage() {
  return <SiteChrome>
    <section className="site-hero">
      <div className="site-width site-hero-grid">
        <div className="site-hero-copy">
          <p className="site-eyebrow">Para vendedores y pequeños negocios</p>
          <h1>Tu negocio,<br /> <em>con las cuentas claras.</em></h1>
          <p>Registra ventas e inventario desde el teléfono. Consulta tus resultados desde la computadora con la misma cuenta.</p>
          <div className="site-actions">
            <Link className="site-button site-dashboard-action" href="/dashboard"><Monitor size={18} /> Acceder al dashboard</Link>
            <Link className="site-button site-download-action" href="/descargar"><Download size={18} /> Descargar aplicación</Link>
          </div>
          <Link className="site-text-link" href="/registro">Crear cuenta</Link>
        </div>
        <ProductPreview />
      </div>
    </section>

    <section id="funciones" className="site-width site-section">
      <Reveal>
        <h2>De la venta al cierre del día.</h2>
        <p className="site-lede">El registro en Caja y las métricas de tu negocio se consultan con la misma cuenta.</p>
        <div className="site-bento">
          {features.map(({ icon: Icon, title, copy }) => <article className="site-tile" key={title}>
            <span className="site-feature-icon"><Icon size={22} /></span>
            <h3>{title}</h3><p>{copy}</p>
          </article>)}
          <article className="site-tile site-ai">
            <div>
              <span className="site-feature-icon"><Sparkles size={22} /></span>
              <h3>Pregúntale a tu asistente</h3>
              <p>Consulta ventas, ganancias y existencias en lenguaje natural. El asistente usa los registros de tu negocio.</p>
            </div>
            <ul><li>¿Cuánto vendí hoy?</li><li>¿Qué productos necesito reponer?</li><li>¿Cuáles fueron mis productos más vendidos?</li></ul>
          </article>
        </div>
      </Reveal>
    </section>

    <section id="preguntas" className="site-width site-section site-faq">
      <h2>Preguntas frecuentes</h2>
      <div>{questions.map(([question, answer]) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}</div>
    </section>
  </SiteChrome>
}
