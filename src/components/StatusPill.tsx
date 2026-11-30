import { useLang } from '../lib/i18n'
import type { Status } from '../types'

export default function StatusPill({ status }: { status: Status }) {
  const { t } = useLang()
  return <span className={`badge badge-${status}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{t(`status.${status}`)}</span>
}
