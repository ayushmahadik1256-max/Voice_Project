import clsx from 'clsx'

export default function Waveform({ active = false, bars = 32, className }: { active?: boolean; bars?: number; className?: string }) {
  return (
    <div className={clsx('flex h-16 items-center justify-center gap-[3px]', className)} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => {
        const base = 8 + ((i * 17) % 26)
        return (
          <span
            key={i}
            className={clsx('wave-bar w-[3px] rounded-full', active ? 'bg-gradient-to-t from-orange to-orange-light' : 'bg-orange/25')}
            style={{
              height: active ? `${base + 18}px` : `${Math.max(4, base / 2)}px`,
              animation: active ? `wave 900ms ease-in-out ${(i % 9) * 70}ms infinite alternate` : 'none',
            }}
          />
        )
      })}
    </div>
  )
}
