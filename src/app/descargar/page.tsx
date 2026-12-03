import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { asset, SiteChrome } from '@/components/site/SiteChrome'
import { androidRelease, downloadQr } from '@/lib/release'

export const metadata: Metadata = {
  title: 'Descargar 5Bro para Android',
  description: 'Consulta la versión disponible y cómo instalar 5Bro en Android.',
}

export default function DownloadPage() {
  const release = androidRelease
  return <SiteChrome>
    <section className="site-width site-section site-prose">
      <p className="site-eyebrow">Aplicación móvil</p>
      <h1>Descarga 5Bro.</h1>
      <p>Registra ventas, gastos e inventario desde tu teléfono Android.</p>
      <div className="site-release site-tile">
        <div>
          {release ? <>
            <dl>
              <div><dt>Versión</dt><dd>{release.version}</dd></div>
              <div><dt>Tamaño</dt><dd>{new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 }).format(release.size / 1_000_000)} MB</dd></div>
              <div><dt>Actualización</dt><dd><time dateTime={release.date}>{new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(release.date))}</time></dd></div>
              <div><dt>Requisitos</dt><dd>{release.requirements}</dd></div>
            </dl>
            <h2>Novedades</h2><p>{release.notes}</p>
            <a className="site-button mt-4" href={release.url}><Download size={18} /> Descargar APK</a>
          </> : <>
            <h3>Descarga pendiente de publicación</h3>
            <p>Mientras se publica el instalador, puedes usar el dashboard web.</p>
          </>}
        </div>
        <figure>
          <Image src={asset(downloadQr)} alt="Código QR de la página de descarga de 5Bro" width={140} height={140} />
          <figcaption>Abre esta página en tu teléfono.</figcaption>
        </figure>
      </div>
      <h2>Cómo instalar el APK</h2>
      <ol>
        <li>Descarga el APK desde esta página en tu teléfono Android.</li>
        <li>Abre el archivo desde las descargas del navegador.</li>
        <li>Si Android lo solicita, permite temporalmente instalar aplicaciones desde ese navegador o gestor de archivos.</li>
        <li>Instala 5Bro, desactiva el permiso temporal e inicia sesión con tu cuenta.</li>
      </ol>
      <Link href="/dashboard" className="site-text-link inline-block mt-6">Acceder al dashboard</Link>
    </section>
  </SiteChrome>
}
