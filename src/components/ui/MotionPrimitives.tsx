import type { ReactNode } from 'react'
import { motion } from 'motion/react'

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const DEFAULT_VIEWPORT = { once: true, amount: 0.15 } as const

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  duration?: number
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  duration = 0.5,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

interface HeroItemProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function HeroItem({ children, className, delay = 0, y = 14 }: HeroItemProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}
