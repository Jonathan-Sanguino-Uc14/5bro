'use client'

import { motion, useReducedMotion } from 'motion/react'

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return <motion.div
    className={className}
    initial={false}
    whileInView={reduce ? undefined : { y: [10, 0], opacity: [0.84, 1] }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.38 }}
  >{children}</motion.div>
}
