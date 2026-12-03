'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ChartNoAxesCombined, ClipboardList, Package, Sparkles, Warehouse } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Resumen', Icon: ChartNoAxesCombined },
  { href: '/dashboard/productos', label: 'Productos', Icon: Package },
  { href: '/dashboard/inventario', label: 'Inventario', Icon: Warehouse },
  { href: '/dashboard/operaciones', label: 'Operaciones', Icon: ClipboardList },
  { href: '/dashboard/asistente', label: 'Asistente', Icon: Sparkles },
]

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1 p-3">
      {navItems.map(({ href, label, Icon }) => {
        const isActive = pathname.replace(/\/$/, '') === href
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
