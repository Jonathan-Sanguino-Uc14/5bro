import Image from 'next/image'
import { ChartNoAxesCombined, LayoutGrid, Package, ReceiptText, Wallet } from 'lucide-react'
import { asset } from './SiteChrome'

export function ProductPreview() {
  return <figure className="site-preview" aria-label="Vista previa del panel web y del asistente móvil">
    <div className="site-display">
      <div className="site-display-bar"><LayoutGrid size={15} /> <strong>5Bro</strong></div>
      <div className="site-display-body">
        <div className="site-display-sidebar">
          <span><ChartNoAxesCombined /> Resumen</span><span><Package /> Productos</span><span><ReceiptText /> Operaciones</span>
        </div>
        <div className="site-display-main">
          <strong>Resumen</strong>
          <div className="site-preview-metrics">
            {['Ventas', 'Gastos', 'Balance'].map(label => <div key={label}><small>{label}</small><b>—</b></div>)}
          </div>
          <div className="site-preview-chart">
            <span>Ventas vs. gastos</span>
            <div><Wallet size={20} /> Tus movimientos aparecerán aquí</div>
          </div>
        </div>
      </div>
    </div>
    <div className="site-phone">
      <Image src={asset('asistente.webp')} alt="Captura del asistente 5Bro en Android con sugerencias de consulta" width={432} height={872} sizes="(max-width: 500px) 118px, 172px" priority />
    </div>
    <figcaption>Panel web y app Android</figcaption>
  </figure>
}
