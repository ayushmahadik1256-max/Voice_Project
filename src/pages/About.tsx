import { HeartHandshake, Languages, LockKeyhole, Sparkles, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader, Stagger } from '../components/ui'

const principles = [
  { icon: Languages, title: 'Speak your language', body: 'A civic tool should meet people where they are. Hindi, Marathi and Hinglish are first-class, not an afterthought.' },
  { icon: Sparkles, title: 'One clear state', body: 'A resident and an officer see the same ticket. No hidden status, no mystery deadline.' },
  { icon: LockKeyhole, title: 'Only what is needed', body: 'The complaint, an approximate spot and a way to find it again. Nothing else is required to file.' },
  { icon: HeartHandshake, title: 'Accountable by default', body: 'Overdue tickets escalate to a named ward officer. Targets are published next to the real numbers.' },
]

const stack = ['React + TypeScript', 'Vite', 'Tailwind CSS', 'GSAP + ScrollTrigger', 'Framer Motion', 'Lenis', 'React Three Fiber', 'Express + Prisma', 'Neon PostgreSQL', 'Web Speech API']

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About the product" title="A city that listens back." description="Shikayat Suno is a voice-first complaint tracker for Indian municipal wards. One spoken sentence becomes a routed ticket, a visible status and a verified fix." actions={<Link to="/story" className="ui-btn-secondary">See the story <ArrowRight className="h-4 w-4" /></Link>} />

      <Stagger className="grid gap-4 sm:grid-cols-2">
        {principles.map((p) => (
          <div key={p.title} className="ui-panel p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-orange/10 text-orange"><p.icon className="h-4 w-4" /></span>
            <h2 className="mt-5 text-[15px] font-bold text-ink">{p.title}</h2>
            <p className="mt-2 text-[12px] leading-6 text-muted">{p.body}</p>
          </div>
        ))}
      </Stagger>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="ui-panel p-5">
          <h2 className="ui-panel-title">Built in the open</h2>
          <p className="mt-3 text-[12px] leading-6 text-muted">The demo runs on seeded data so every screen can be explored without a database. Connect Neon PostgreSQL with <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-ink">DATABASE_URL</code>, run the Prisma migration and the seed script, then switch <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-ink">VITE_DATA_MODE=live</code> to use the real API.</p>
        </section>
        <section className="ui-panel p-5">
          <p className="ui-label">Stack</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{stack.map((s) => <span key={s} className="ui-chip">{s}</span>)}</div>
        </section>
      </div>
    </>
  )
}
