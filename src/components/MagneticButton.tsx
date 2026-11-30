import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'
import clsx from 'clsx'
import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../lib/motion'

const MotionLink = motion.create(Link)

type Props = {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
}

export default function MagneticButton({ children, to, href, onClick, variant = 'primary', className, type = 'button', disabled, ariaLabel }: Props) {
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18 })
  const sy = useSpring(y, { stiffness: 220, damping: 18 })

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || disabled) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.22)
  }
  const reset = () => { x.set(0); y.set(0) }

  const shared = {
    onMouseMove: onMove,
    onMouseLeave: reset,
    style: { x: sx, y: sy },
    className: clsx(variant === 'primary' ? 'btn-primary' : 'btn-ghost', className),
    'aria-label': ariaLabel,
  }

  if (to) return <MotionLink to={to} {...shared}>{children}</MotionLink>
  if (href) return <motion.a href={href} {...shared}>{children}</motion.a>
  return <motion.button type={type} onClick={onClick} disabled={disabled} {...shared}>{children}</motion.button>
}
