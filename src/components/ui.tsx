import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { useLang } from '../lib/i18n'
import { usePrefersReducedMotion } from '../lib/motion'
import type { Status } from '../types'

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-orange">{eyebrow}</p>}
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-.035em] text-ink sm:text-[30px]">{title}</h1>
        {description && <p className="mt-2 text-[13px] leading-6 text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Stagger({ children, className, gap = 0.045 }: { children: ReactNode[]; className?: string; gap?: number }) {
  const reduced = usePrefersReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : 'hidden'}
      animate="show"
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children.map((child, i) => (
        <motion.div
          key={i}
          className="h-full"
          variants={{
            hidden: { opacity: 0, y: reduced ? 0 : 6 },
            show: { opacity: 1, y: 0, transition: { duration: reduced ? 0.15 : 0.28, ease: [0.23, 1, 0.32, 1] } },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}

export function KpiCard({ label, value, hint, icon: Icon, accent = 'orange' }: {
  label: string
  value: string | number
  hint?: string
  icon: typeof X
  accent?: 'orange' | 'teal' | 'red' | 'blue'
}) {
  const tones = {
    orange: 'bg-orange/10 text-orange',
    teal: 'bg-teal/10 text-teal',
    red: 'bg-red-50 text-red-600',
    blue: 'bg-blue-50 text-blue-600',
  }
  return (
    <div className="ui-panel p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[12px] font-semibold text-muted">{label}</p>
        <span className={clsx('grid h-8 w-8 place-items-center rounded-lg', tones[accent])}><Icon className="h-4 w-4" /></span>
      </div>
      <p className="ui-num mt-3 font-display text-[28px] font-bold leading-none tracking-[-.04em] text-ink">{value}</p>
      {hint && <p className="mt-2 text-[11px] font-medium text-muted">{hint}</p>}
    </div>
  )
}

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useLang()
  return <span className={`ui-badge ui-badge-${status}`}>{t(`status.${status}`)}</span>
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="ui-empty">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-canvas text-muted/60">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 10h8M8 14h5" /></svg>
      </div>
      <p className="mt-4 text-sm font-bold text-ink">{title}</p>
      <p className="mt-1.5 max-w-sm text-[12px] leading-5 text-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Meter({ value, tone = 'orange' }: { value: number; tone?: 'orange' | 'teal' | 'red' | 'blue' }) {
  const colors = { orange: 'bg-orange', teal: 'bg-teal', red: 'bg-red-500', blue: 'bg-blue-500' }
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/[.07]">
      <div className={clsx('h-full rounded-full transition-[width] duration-300 ease-out', colors[tone])} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function Drawer({ open, onClose, title, subtitle, children, footer }: {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <motion.button
            type="button"
            aria-label="Close panel"
            className="absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.1 : 0.2, ease: 'easeOut' }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="ui-scroll absolute right-0 top-0 flex h-full w-full max-w-[480px] flex-col overflow-y-auto border-l border-line bg-white shadow-[-12px_0_40px_-24px_rgba(90,34,0,.45)]"
            initial={{ x: reduced ? 0 : '100%', opacity: reduced ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduced ? 0 : '100%', opacity: reduced ? 0 : 1 }}
            transition={{ duration: reduced ? 0.12 : 0.26, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
              <div>
                <h2 className="font-display text-[17px] font-bold tracking-tight text-ink">{title}</h2>
                {subtitle && <p className="mt-1 font-mono text-[11px] font-semibold text-muted">{subtitle}</p>}
              </div>
              <button type="button" onClick={onClose} className="ui-icon-btn" aria-label="Close"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 px-6 py-5">{children}</div>
            {footer && <div className="border-t border-line bg-[#FFF7F0] px-6 py-4">{footer}</div>}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
