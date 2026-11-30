import { Link } from 'react-router-dom'
import { AudioLines, Building2, CheckCircle2, ScanSearch, Sparkles, ArrowRight } from 'lucide-react'
import Waveform from '../components/Waveform'
import { PageHeader, Stagger } from '../components/ui'

const steps = [
  { n: '01', title: 'Bolo', body: 'Tap the mic and say what is wrong, in your own words. Hindi, Marathi or Hinglish — all welcome.', icon: AudioLines },
  { n: '02', title: 'Samjho', body: 'The system pulls out the category, the place and how urgent it is. One short clarifying question if it needs one.', icon: ScanSearch },
  { n: '03', title: 'Ticket banao', body: 'You confirm the spot and get a ticket ID like SS-2026-00482, routed to the correct department.', icon: Sparkles },
  { n: '04', title: 'Kaam karo', body: 'The officer assigns a crew. Status changes land on the same ticket, with notes the resident can read.', icon: Building2 },
  { n: '05', title: 'Theek karo', body: 'Fixed, verified and closed. If a deadline is missed, the ward officer is alerted automatically.', icon: CheckCircle2 },
]

export default function HowItWorks() {
  return (
    <>
      <PageHeader eyebrow="Documentation" title="How it works" description="Five beats, one ticket. From a spoken complaint to a verified fix, with the same visible state for residents and officers." actions={<Link to="/report" className="ui-btn-primary">Try it <ArrowRight className="h-4 w-4" /></Link>} />

      <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="ui-panel p-5">
            <div className="flex items-start justify-between"><span className="ui-num text-[28px] font-bold leading-none text-orange/25">{s.n}</span><span className="grid h-9 w-9 place-items-center rounded-lg bg-orange/10 text-orange"><s.icon className="h-4 w-4" /></span></div>
            <h2 className="mt-5 text-[15px] font-bold text-ink">{s.title}</h2>
            <p className="mt-2 text-[12px] leading-6 text-muted">{s.body}</p>
          </div>
        ))}
        <div className="ui-panel flex flex-col justify-between bg-ember p-5 text-white">
          <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-orange-light">No login required</p><h2 className="mt-3 text-[17px] font-bold">A complaint is just a sentence away.</h2><p className="mt-2 text-[12px] leading-6 text-white/55">Your browser turns speech into text. Nothing is sent anywhere until you create a ticket.</p></div>
          <Link to="/report" className="ui-btn-primary mt-6 w-full">Report a complaint</Link>
        </div>
      </Stagger>

      <section className="ui-panel mt-6 overflow-hidden">
        <div className="ui-panel-head"><div><h2 className="ui-panel-title">One sentence → one structured ticket</h2><p className="mt-1 text-[11px] text-muted">The demo parser runs locally until you connect the API</p></div><span className="ui-chip">Example</span></div>
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-[#FFF7F0] p-5">
            <Waveform active bars={44} />
            <p className="mt-5 text-[15px] font-semibold italic text-ink">“Main road pe streetlight kharab hai…”</p>
          </div>
          <div className="grid gap-2 content-start">
            {[['Category', 'Streetlight'], ['Location', 'Ward 04 · Bandra East'], ['Urgency', 'High'], ['Routes to', 'Electrical department']].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between rounded-lg border border-line px-4 py-3"><span className="text-[11px] font-semibold text-muted">{k}</span><span className="text-[12px] font-bold text-ink">{v}</span></div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
