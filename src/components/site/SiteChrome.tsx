import Image from 'next/image'
import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export const asset = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/5bro/${name}`

export function Brand() {
  return <Link href="/" className="site-brand" aria-label="5Bro, inicio">
    <Image src={asset('icon.png')} alt="" width={34} height={34} />
    <span>5Bro</span>
  </Link>
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return <div className="site">
    <a className="site-skip" href="#contenido">Saltar al contenido</a>
    <header className="site-header">
      <div className="site-width site-nav">
        <Brand />
        <nav aria-label="Navegación principal">
          <Link className="site-nav-product" href="/#funciones">Funciones</Link>
          <Link href="/descargar">Descargar</Link>
          <Link href="/login">Iniciar sesión</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
    <main id="contenido" tabIndex={-1} className="site-enter">{children}</main>
    <footer className="site-width site-footer">
      <Brand />
      <nav aria-label="Enlaces del pie">
        <Link href="/privacidad">Privacidad</Link>
        <Link href="/terminos">Términos</Link>
        <Link href="/#preguntas">Ayuda</Link>
      </nav>
    </footer>
  </div>
}
