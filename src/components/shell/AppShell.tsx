import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AudioLines, BarChart3, Bell, BookOpen, ChevronRight, ClipboardCheck, Info,
  LayoutDashboard, ListFilter, Menu, PlayCircle, ScanSearch, Settings2, SquarePen, X,
} from 'lucide-react'
import clsx from 'clsx'
import LanguageToggle from '../LanguageToggle'
import { usePrefersReducedMotion } from '../../lib/motion'

type Item = { to: string; label: string; icon: typeof LayoutDashboard }

const groups: { title: string; items: Item[] }[] = [
  {
    title: 'Workspace',
    items: [
      { to: '/overview', label: 'Overview', icon: LayoutDashboard },
      { to: '/report', label: 'New complaint', icon: SquarePen },
      { to: '/track', label: 'Track a ticket', icon: ScanSearch },
      { to: '/complaints', label: 'All complaints', icon: ListFilter },
    ],
  },
  {
    title: 'Operations',
    items: [
      { to: '/dashboard/officer', label: 'Officer queue', icon: ClipboardCheck },
      { to: '/dashboard/public', label: 'Ward analytics', icon: BarChart3 },
      { to: '/admin', label: 'Administration', icon: Settings2 },
    ],
  },
  {
    title: 'Learn',
    items: [
      { to: '/how-it-works', label: 'How it works', icon: BookOpen },
      { to: '/about', label: 'About', icon: Info },
      { to: '/', label: 'Landing page', icon: PlayCircle },
    ],
  },
]

const labels: Record<string, string> = {
  '/': 'Landing', '/overview': 'Overview', '/report': 'New complaint', '/track': 'Track a ticket', '/complaints': 'All complaints',
  '/dashboard/officer': 'Officer queue', '/dashboard/public': 'Ward analytics', '/admin': 'Administration',
  '/how-it-works': 'How it works', '/about': 'About', '/story': 'Landing',
}

function NavGroups({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Main navigation">
      {groups.map((group) => (
        <div key={group.title} className="mb-6">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-white/35">{group.title}</p>
          <div className="space-y-0.5">
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onNavigate}
                className={({ isActive }) => clsx(
                  'relative flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-orange/60',
                  isActive || pathname.startsWith(`${item.to}/`) ? 'bg-white/[.09] text-white' : 'text-white/55 hover:bg-white/[.05] hover:text-white/90',
                )}
              >
                {({ isActive }) => (
                  <>
                    {(isActive || pathname.startsWith(`${item.to}/`)) && <span className="absolute left-0 h-5 w-[3px] rounded-r bg-orange" />}
                    <item.icon className="h-[17px] w-[17px] shrink-0" />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </nav>
  )
}

function Brand() {
  return (
    <Link to="/overview" className="flex items-center gap-2.5 px-3" aria-label="Shikayat Suno overview">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-orange text-white shadow-[0_4px_12px_-4px_rgba(255,122,26,.7)]"><AudioLines className="h-[18px] w-[18px]" /></span>
      <span className="leading-tight">
        <span className="block text-[14px] font-bold tracking-tight text-white">Shikayat <span className="text-orange-light">Suno</span></span>
        <span className="block text-[10px] font-medium text-white/35">Civic operations</span>
      </span>
    </Link>
  )
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="flex h-[72px] shrink-0 items-center border-b border-white/[.07]">
        <Brand />
      </div>
      <NavGroups onNavigate={onNavigate} />
      <div className="shrink-0 border-t border-white/[.07] p-3">
        <div className="rounded-lg bg-white/[.05] p-3">
          <p className="text-[11px] font-bold text-white/85">Demo workspace</p>
          <p className="mt-1 text-[10px] leading-4 text-white/40">Ward 04 · Bandra East<br />Seeded data, no live tickets</p>
        </div>
        <div className="mt-3 flex items-center gap-2.5 px-1">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-orange/20 text-[11px] font-bold text-orange-light">AM</span>
          <span className="leading-tight"><span className="block text-[12px] font-semibold text-white/85">Aarav Mehta</span><span className="block text-[10px] text-white/35">Resident · Demo</span></span>
        </div>
      </div>
    </>
  )
}

export default function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const reduced = usePrefersReducedMotion()

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing = target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        searchRef.current?.focus()
      }
      if (e.key === 'Escape' && document.activeElement === searchRef.current) searchRef.current?.blur()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/track?q=${encodeURIComponent(query.trim())}`)
    searchRef.current?.blur()
  }

  const current = labels[pathname] ?? (pathname.startsWith('/confirmation/') ? 'Ticket created' : 'Overview')

  return (
    <div className="ember-canvas min-h-screen">
      <aside className="ember-sidebar fixed inset-y-0 left-0 z-50 hidden w-[248px] flex-col lg:flex">
        <SidebarBody />
      </aside>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.button type="button" aria-label="Close menu" className="absolute inset-0 bg-ink/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0.1 : 0.18, ease: 'easeOut' }} onClick={() => setOpen(false)} />
            <motion.aside className="ember-sidebar absolute inset-y-0 left-0 flex w-[272px] flex-col" initial={{ x: reduced ? 0 : '-100%' }} animate={{ x: 0 }} exit={{ x: reduced ? 0 : '-100%' }} transition={{ duration: reduced ? 0.12 : 0.24, ease: [0.32, 0.72, 0, 1] }}>
              <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-5 grid h-8 w-8 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white" aria-label="Close menu"><X className="h-4 w-4" /></button>
              <SidebarBody onNavigate={() => setOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-[#FFFBF7]/95 px-5 backdrop-blur-md sm:px-8">
          <button type="button" className="ui-icon-btn lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-4 w-4" /></button>
          <div className="flex min-w-0 items-center gap-1.5 text-[12px]">
            <span className="hidden text-muted sm:inline">Workspace</span>
            <ChevronRight className="hidden h-3.5 w-3.5 text-muted/50 sm:inline" />
            <span className="truncate font-semibold text-ink">{current}</span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <form onSubmit={submit} className="relative hidden md:block" role="search">
              <ScanSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/60" />
              <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} className="ui-input w-[230px] !pl-9 !pr-9" placeholder="Search ticket or phone" aria-label="Search tickets" />
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-line bg-canvas px-1.5 py-0.5 text-[10px] font-bold text-muted">/</kbd>
            </form>
            <Link to="/track" className="ui-icon-btn md:hidden" aria-label="Search tickets"><ScanSearch className="h-4 w-4" /></Link>
            <div className="hidden sm:block"><LanguageToggle compact /></div>
            <Link to="/dashboard/officer" className="ui-icon-btn relative" aria-label="Open officer queue"><Bell className="h-4 w-4" /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-orange ring-2 ring-white" /></Link>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-bold text-white" title="Demo account">AM</span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-5 py-7 sm:px-8 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
