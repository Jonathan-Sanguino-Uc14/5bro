'use client'

import { useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'

function currentTheme() {
  return document.documentElement.classList.contains('dark')
}

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

export function useDarkTheme() {
  return useSyncExternalStore(subscribe, currentTheme, () => false)
}

export function ThemeToggle() {
  const dark = useDarkTheme()
  const label = dark ? 'Activar modo claro' : 'Activar modo oscuro'

  function toggle() {
    const next = !currentTheme()
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('5bro-theme', next ? 'dark' : 'light') } catch {}
  }

  return <button type="button" className="site-theme" onClick={toggle} aria-label={label} title={label}>
    {dark ? <Sun size={18} /> : <Moon size={18} />}
  </button>
}
