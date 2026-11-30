import { lazy, Suspense, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AppShell from './components/shell/AppShell'
import Footer from './components/Footer'
import { ScrollTrigger, usePrefersReducedMotion } from './lib/motion'

const Landing = lazy(() => import('./pages/Landing'))
const Overview = lazy(() => import('./pages/Overview'))
const Report = lazy(() => import('./pages/Report'))
const Confirmation = lazy(() => import('./pages/Confirmation'))
const Track = lazy(() => import('./pages/Track'))
const MyComplaints = lazy(() => import('./pages/MyComplaints'))
const OfficerDashboard = lazy(() => import('./pages/OfficerDashboard'))
const PublicDashboard = lazy(() => import('./pages/PublicDashboard'))
const Admin = lazy(() => import('./pages/Admin'))
const HowItWorks = lazy(() => import('./pages/HowItWorks'))
const About = lazy(() => import('./pages/About'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Loading() {
  return <div className="grid min-h-[50vh] place-items-center"><div className="flex flex-col items-center gap-3"><span className="h-7 w-7 animate-spin rounded-full border-[3px] border-orange/20 border-t-orange" /><span className="text-[10px] font-bold uppercase tracking-widest text-muted">Loading…</span></div></div>
}

export default function App() {
  const location = useLocation()
  const reduced = usePrefersReducedMotion()
  const bare = location.pathname === '/' || location.pathname === '/story'

  useEffect(() => {
    window.scrollTo(0, 0)
    let active = true
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    document.fonts?.ready.then(() => { if (active) ScrollTrigger.refresh() })
    return () => {
      active = false
      window.clearTimeout(id)
    }
  }, [location.pathname])

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', '#6E2600')
  }, [])

  const pages = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={reduced ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.14, ease: 'easeOut' }}
      >
        <Suspense fallback={<Loading />}>
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/report" element={<Report />} />
            <Route path="/confirmation/:id" element={<Confirmation />} />
            <Route path="/track" element={<Track />} />
            <Route path="/complaints" element={<MyComplaints />} />
            <Route path="/dashboard/public" element={<PublicDashboard />} />
            <Route path="/dashboard/officer" element={<OfficerDashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<About />} />
            <Route path="/story" element={<Landing />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )

  if (bare) return (
    <div className="story-orange min-h-screen">
      <Link to="/overview" className="fixed right-4 top-4 z-[80] inline-flex h-9 items-center gap-2 rounded-lg border border-[#FFF0E2]/30 bg-[#6E2600]/75 px-3 text-[12px] font-semibold text-[#FFF0E2] backdrop-blur-md transition-[transform,background-color] duration-150 ease-out active:scale-[.97] hover:bg-[#A84300]"><ArrowLeft className="h-4 w-4" /> Back to workspace</Link>
      {pages}
      <Footer />
    </div>
  )
  return <AppShell>{pages}</AppShell>
}
