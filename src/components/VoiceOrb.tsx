import { Mic, Square } from 'lucide-react'
import clsx from 'clsx'
import { useLang } from '../lib/i18n'

export default function VoiceOrb({ listening, onClick, size = 'lg' }: { listening: boolean; onClick: () => void; size?: 'lg' | 'sm' }) {
  const { t } = useLang()
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative grid place-items-center">
        {listening && [0, 1, 2].map((i) => (
          <span key={i} className="absolute h-full w-full animate-ring rounded-full border-2 border-orange/40" style={{ animationDelay: `${i * 700}ms` }} />
        ))}
        <button
          onClick={onClick}
          aria-label={listening ? t('report.stop') : t('hero.tap')}
          className={clsx(
            'voice-orb-button relative z-10 grid place-items-center rounded-full bg-gradient-to-br from-orange to-orange-light text-white shadow-glow transition-transform duration-200 ease-out active:scale-[.95]',
            size === 'lg' ? 'h-28 w-28 sm:h-32 sm:w-32' : 'h-16 w-16',
          )}
        >
          {listening ? <Square className={size === 'lg' ? 'h-9 w-9 fill-white' : 'h-5 w-5 fill-white'} /> : <Mic className={size === 'lg' ? 'h-11 w-11' : 'h-6 w-6'} />}
        </button>
      </div>
      <p className="voice-label text-sm font-bold text-ink/60">{listening ? t('report.listen') : t('hero.tap')}</p>
    </div>
  )
}
