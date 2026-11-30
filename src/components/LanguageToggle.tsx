import clsx from 'clsx'
import { useLang, type Lang } from '../lib/i18n'

const options: { id: Lang; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'hi', label: 'हिं' },
  { id: 'mr', label: 'मरा' },
]

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={clsx('flex items-center rounded-full border border-ink/10 bg-white p-1', compact ? 'text-[11px]' : 'text-xs')} role="group" aria-label={t('common.language')}>
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => setLang(o.id)}
          aria-pressed={lang === o.id}
          className={clsx('rounded-full px-2.5 py-1.5 font-bold transition-colors duration-200', lang === o.id ? 'bg-ink text-white' : 'text-ink/55 hover:text-ink')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
