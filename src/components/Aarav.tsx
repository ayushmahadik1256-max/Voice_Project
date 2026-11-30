import clsx from 'clsx'

export type AaravPose = 'jump' | 'point' | 'speak' | 'ticket' | 'celebrate'

const sources: Record<AaravPose, string> = {
  jump: '/aarav/aarav-jump.png',
  point: '/aarav/aarav-point.png',
  speak: '/aarav/aarav-speak.png',
  ticket: '/aarav/aarav-ticket.png',
  celebrate: '/aarav/aarav-celebrate.png',
}

const descriptions: Record<AaravPose, string> = {
  jump: 'Aarav jumping with excitement while reporting a civic issue',
  point: 'Aarav pointing toward a problem that needs fixing',
  speak: 'Aarav speaking into a microphone at a public meeting',
  ticket: 'Aarav holding up a civic issue ticket',
  celebrate: 'Aarav celebrating a resolved complaint',
}

/**
 * Aarav artwork, generated as transparent PNGs and kept in /public/aarav/.
 * Each pose uses the same character model so he stays recognizable across
 * the story pages. The parent controls size; this fills it and anchors the
 * feet to the bottom edge.
 */
export default function Aarav({ pose = 'jump', className, floating = true }: { pose?: AaravPose; className?: string; floating?: boolean }) {
  return (
    <img
      src={sources[pose]}
      alt={descriptions[pose]}
      draggable={false}
      decoding="async"
      className={clsx(
        'h-full w-full select-none object-contain object-bottom drop-shadow-[0_14px_16px_rgba(90,34,0,0.18)]',
        floating && 'animate-float',
        className,
      )}
    />
  )
}
