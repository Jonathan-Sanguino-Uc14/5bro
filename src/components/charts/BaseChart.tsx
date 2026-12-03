'use client'

import { useEffect, useRef } from 'react'
import type { ECharts, EChartsOption } from 'echarts'
import { useReducedMotion } from 'motion/react'
import { useDarkTheme } from '@/components/site/ThemeToggle'

let echartsLoad: Promise<typeof import('echarts')> | undefined

function loadCharts() {
  echartsLoad ??= import('echarts')
  return echartsLoad
}

interface BaseChartProps {
  option: Record<string, unknown>
  style?: React.CSSProperties
  className?: string
  theme?: 'light' | 'dark'
}

export function BaseChart({ option, style, className, theme }: BaseChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<ECharts | null>(null)
  const dark = useDarkTheme()
  const reduce = useReducedMotion()
  const chartTheme = theme ?? (dark ? 'dark' : 'light')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let cancelled = false
    const observer = new ResizeObserver(() => chartRef.current?.resize())
    observer.observe(container)

    void loadCharts().then(ec => {
      if (!cancelled) chartRef.current = ec.init(container, chartTheme)
    })

    return () => {
      cancelled = true
      observer.disconnect()
      chartRef.current?.dispose()
      chartRef.current = null
    }
  }, [chartTheme])

  useEffect(() => {
    let cancelled = false
    void loadCharts().then(() => {
      if (!cancelled) chartRef.current?.setOption({
        ...option,
        backgroundColor: 'transparent',
        aria: { enabled: true },
        ...(reduce ? { animation: false } : {}),
      } as EChartsOption, true)
    })
    return () => { cancelled = true }
  }, [option, chartTheme, reduce])

  return <div ref={containerRef} className={className} style={{ width: '100%', height: 280, ...style }} />
}
