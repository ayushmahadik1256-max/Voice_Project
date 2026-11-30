import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertOctagon, ArrowRight, Check, ChevronLeft, LocateFixed, Mic2,
  RotateCcw, ShieldAlert, Sparkles,
} from 'lucide-react'
import VoiceOrb from '../components/VoiceOrb'
import Waveform from '../components/Waveform'
import { PageHeader } from '../components/ui'
import { categories } from '../data/demo'
import { api } from '../lib/api'
import { useLang } from '../lib/i18n'
import { useSpeech } from '../lib/speech'
import type { ParsedVoice, Urgency } from '../types'

type Step = 'speak' | 'clarify' | 'location' | 'review' | 'emergency'
const steps: Step[] = ['speak', 'clarify', 'location', 'review']
const labels = ['Speak', 'Clarify', 'Location', 'Review']

export default function Report() {
  const { t, lang } = useLang()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('speak')
  const [transcript, setTranscript] = useState('')
  const [allText, setAllText] = useState('')
  const [parsed, setParsed] = useState<ParsedVoice | null>(null)
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [urgency, setUrgency] = useState<Urgency>('MEDIUM')
  const [retries, setRetries] = useState(0)
  const [silence, setSilence] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const silenceTimer = useRef<number | undefined>(undefined)

  const handleText = useCallback(async (text: string) => {
    if (!text.trim()) return
    const combined = `${allText} ${text}`.trim()
    setAllText(combined)
    setTranscript(text)
    setSilence(false)
    setBusy(true)
    try {
      const result = await api.parse(combined)
      setParsed(result)
      if (result.emergency) { setStep('emergency'); return }
      if (result.category) setCategory(result.category)
      if (result.location) setLocation(result.location)
      if (result.urgency) setUrgency(result.urgency)
      if (result.confidence < 0.55 && retries < 2) {
        setRetries((r) => r + 1)
        setStep('clarify')
      } else if (!result.category && retries >= 2) {
        setCategory('Other')
        setStep('location')
      } else {
        setStep('location')
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not understand that. Try again.')
    } finally { setBusy(false) }
  }, [allText, retries])

  const speech = useSpeech(lang, handleText)

  useEffect(() => {
    if (!speech.listening) { window.clearTimeout(silenceTimer.current); return }
    silenceTimer.current = window.setTimeout(() => setSilence(true), 6000)
    return () => window.clearTimeout(silenceTimer.current)
  }, [speech.listening, transcript])

  const answerClarification = (value: string) => {
    setSilence(false)
    void handleText(value)
  }

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      const result = await api.create({ description: allText || transcript, category: category || 'Other', location, urgency })
      if (result.duplicate && result.existing) {
        setError(`A similar ${result.existing.category.toLowerCase()} complaint already exists nearby: ${result.existing.id}. You can still track it.`)
        navigate(`/track?q=${result.existing.id}`)
        return
      }
      if (result.complaint) navigate(`/confirmation/${result.complaint.id}`, { state: { complaint: result.complaint } })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save the complaint.')
    } finally { setBusy(false) }
  }

  const useGeolocation = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation(`Lat ${pos.coords.latitude.toFixed(3)}, Lon ${pos.coords.longitude.toFixed(3)}`),
      () => setError('Location permission was denied. Please type your street or ward.'),
      { timeout: 8000 },
    )
  }

  const stepIndex = steps.indexOf(step)

  return (
    <>
      <PageHeader
        eyebrow="Workspace · Intake"
        title="New complaint"
        description="One question at a time. Take your time — Hindi, Marathi or Hinglish all work."
        actions={<button type="button" className="ui-btn-ghost" onClick={() => step === 'speak' ? navigate(-1) : setStep('speak')}><ChevronLeft className="h-4 w-4" /> Back</button>}
      />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${stepIndex >= i ? 'bg-orange text-white' : 'bg-ink/[.07] text-muted'}`}>{stepIndex > i ? <Check className="h-3 w-3" /> : i + 1}</span>
            <span className={`hidden text-[11px] font-semibold sm:block ${stepIndex >= i ? 'text-ink' : 'text-muted/70'}`}>{labels[i]}</span>
            {i < steps.length - 1 && <span className={`h-[2px] flex-1 rounded-full ${stepIndex > i ? 'bg-orange' : 'bg-ink/[.07]'}`} />}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_310px]">
        <section className="ui-panel p-5 sm:p-6">
          {step === 'speak' && (
            <>
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-orange">Step 1 · Speak</p>
              <h2 className="mt-2 text-[19px] font-bold tracking-tight text-ink">{t('report.title')}</h2>
              <p className="mt-1.5 text-[12px] leading-5 text-muted">{t('report.sub')}</p>
              <div className="mt-5 rounded-xl border border-line bg-[#FFF7F0] p-5">
                <Waveform active={speech.listening} bars={44} />
                <p className="mt-5 min-h-[64px] text-[17px] font-semibold leading-snug text-ink">{speech.transcript || <span className="text-muted/50">“Main road pe streetlight kharab hai…”</span>}</p>
                <div className="mt-5 flex flex-col items-center gap-2">
                  <VoiceOrb listening={speech.listening} onClick={() => speech.listening ? speech.stop() : speech.start()} />
                  {!speech.supported && <p className="text-center text-[11px] text-muted">Speech recognition isn't available in this browser — use “Type instead”.</p>}
                  {speech.error && <p className="text-center text-[11px] text-red-600">Mic access was blocked. Type your complaint instead.</p>}
                  {silence && <p className="rounded-full bg-orange/10 px-3 py-1.5 text-[11px] font-bold text-orange">Boliye? Mic chal hai — hum sun rahe hain. 🙂</p>}
                </div>
                <form className="mt-5 flex gap-2" onSubmit={(e) => { e.preventDefault(); void handleText(transcript); setTranscript('') }}>
                  <input className="ui-input" value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder={t('report.type')} aria-label={t('report.type')} />
                  <button className="ui-btn-primary !px-3" type="submit" aria-label="Send text"><ArrowRight className="h-4 w-4" /></button>
                </form>
              </div>
            </>
          )}

          {step === 'clarify' && (
            <>
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-orange">Step 2 · One quick question</p>
              <h2 className="mt-2 text-[19px] font-bold tracking-tight text-ink">{parsed?.question ?? 'Can you tell us a little more?'}</h2>
              <p className="mt-1.5 text-[12px] text-muted">Confidence {Math.round((parsed?.confidence ?? 0.4) * 100)}% · Attempt {retries} of 2</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(parsed?.category ? [] : categories.slice(0, 6)).map((c) => (
                  <button key={c.id} type="button" className="ui-chip hover:border-orange/40 hover:text-orange" onClick={() => answerClarification(`${c.label} near ${location || 'my ward'}`)}>{c.label}</button>
                ))}
                {!parsed?.location && ['Ward 4 · Bandra East', 'Ward 1 · Ashok Nagar', 'Ward 7 · Kurla'].map((l) => (
                  <button key={l} type="button" className="ui-chip hover:border-orange/40 hover:text-orange" onClick={() => answerClarification(`The location is ${l}`)}>{l}</button>
                ))}
              </div>
              <form className="mt-5 flex gap-2" onSubmit={(e) => { e.preventDefault(); void answerClarification(transcript); setTranscript('') }}>
                <input className="ui-input" value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder="Type or speak your answer…" aria-label="Clarification answer" />
                <button className="ui-btn-primary !px-3" type="submit" aria-label="Send answer"><ArrowRight className="h-4 w-4" /></button>
              </form>
              <button className="ui-btn-ghost mt-4" type="button" onClick={() => { setRetries(2); setCategory(category || 'Other'); setStep('location') }}><RotateCcw className="h-4 w-4" /> Skip clarifications</button>
            </>
          )}

          {step === 'location' && (
            <>
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-orange">Step 3 · Confirm the spot</p>
              <h2 className="mt-2 text-[19px] font-bold tracking-tight text-ink">Where exactly is it?</h2>
              <p className="mt-1.5 text-[12px] leading-5 text-muted">A ward and street help the crew find it the first time. We only use this to route your ticket.</p>
              <div className="mt-5 space-y-4">
                <div><label className="ui-label" htmlFor="complaint-location">Street / landmark / ward</label><input id="complaint-location" className="ui-input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Main Road, Ward 4" /></div>
                <button className="ui-btn-secondary" type="button" onClick={useGeolocation}><LocateFixed className="h-4 w-4" /> Use my current location</button>
              </div>
              <div className="mt-6"><button className="ui-btn-primary" type="button" onClick={() => setStep('review')} disabled={!location.trim()}>Continue <ArrowRight className="h-4 w-4" /></button></div>
            </>
          )}

          {step === 'review' && (
            <>
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-orange">Step 4 · Ready to send</p>
              <h2 className="mt-2 text-[19px] font-bold tracking-tight text-ink">Looks right?</h2>
              <div className="mt-5 divide-y divide-line rounded-xl border border-line">
                <Row label="What" value={category || 'Other'} />
                <Row label="Where" value={location} />
                <Row label="Urgency" value={urgency} />
                <Row label="Your words" value={allText || '—'} />
              </div>
              {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-[12px] font-semibold text-red-700">{error}</p>}
              <div className="mt-6 flex flex-wrap gap-2">
                <button className="ui-btn-primary" type="button" onClick={() => void save()} disabled={busy}>{busy ? 'Creating ticket…' : 'Create ticket'} <Check className="h-4 w-4" /></button>
                <button className="ui-btn-secondary" type="button" onClick={() => setStep('location')}>Edit location</button>
              </div>
            </>
          )}

          {step === 'emergency' && (
            <div className="rounded-xl border-2 border-red-200 bg-red-50 p-6">
              <p className="inline-flex items-center gap-1.5 rounded-md bg-red-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-red-700"><ShieldAlert className="h-3.5 w-3.5" /> Emergency detected</p>
              <h2 className="mt-4 text-[20px] font-bold tracking-tight text-red-900">Fire or gas? Call first, report second.</h2>
              <p className="mt-3 text-[13px] leading-6 text-red-900/70">This needs immediate human help — not a civic ticket. Move to a safe spot and call:</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[['112', 'National emergency'], ['101', 'Fire services'], ['1906', 'Gas leak helpline']].map(([num, label]) => (
                  <a key={num} href={`tel:${num}`} className="rounded-lg bg-white p-4 shadow-[0_1px_2px_rgba(90,34,0,.08)]"><span className="text-[20px] font-bold text-red-600">{num}</span><p className="mt-1 text-[10px] font-semibold text-muted">{label}</p></a>
                ))}
              </div>
              <p className="mt-5 text-[11px] text-red-900/60">After everyone is safe, come back and file a complaint so the ward can follow up.</p>
            </div>
          )}
          {error && step !== 'review' && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-[12px] font-semibold text-red-700">{error}</p>}
        </section>

        <aside className="space-y-4">
          <div className="ui-panel p-5">
            <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-orange" /><h2 className="ui-panel-title">Live extraction</h2></div>
            <p className="mt-1 text-[11px] text-muted">Fields fill in as the system understands your words.</p>
            <div className="mt-4 space-y-3">
              <Field label="Category" value={category || 'Waiting…'} done={Boolean(category)} />
              <Field label="Location" value={location || 'Waiting…'} done={Boolean(location)} />
              <Field label="Urgency" value={urgency} done={Boolean(parsed?.urgency)} />
              <Field label="Confidence" value={parsed ? `${Math.round(parsed.confidence * 100)}%` : '—'} done={Boolean(parsed)} />
            </div>
          </div>
          <div className="ui-panel p-5">
            <div className="flex items-center gap-2"><Mic2 className="h-4 w-4 text-orange" /><h2 className="ui-panel-title">Voice first</h2></div>
            <p className="mt-2 text-[12px] leading-5 text-muted">Speak naturally in Hindi, Marathi or Hinglish. You can always type instead — no English test, no long forms.</p>
            <div className="mt-4 flex flex-wrap gap-1.5"><span className="ui-chip">हिंदी</span><span className="ui-chip">मराठी</span><span className="ui-chip">Hinglish</span></div>
          </div>
          <div className="rounded-lg border border-line bg-[#FFF7F0] p-4 text-[11px] leading-5 text-muted"><AlertOctagon className="mb-2 h-4 w-4 text-orange" /> Emergency? Call 112, 101 or 1906 first. Tickets are not for immediate danger.</div>
        </aside>
      </div>
    </>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:gap-6"><span className="w-24 shrink-0 text-[10px] font-bold uppercase tracking-[.1em] text-muted">{label}</span><span className="text-[13px] font-semibold capitalize text-ink">{value}</span></div>
}

function Field({ label, value, done }: { label: string; value: string; done: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2.5">
      <span className="text-[11px] font-semibold text-muted">{label}</span>
      <span className={`flex items-center gap-1.5 text-[11px] font-bold ${done ? 'text-ink' : 'text-muted/50'}`}>{done && <Check className="h-3 w-3 text-teal" />}{value}</span>
    </div>
  )
}
