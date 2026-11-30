import { useEffect, useRef, useState } from 'react'
import LazyScene3D from './LazyScene3D'
import type Scene3DType from './Scene3D'

/** Mounts a WebGL canvas only when its section is close to the viewport. */
export default function VisibleScene3D(props: React.ComponentProps<typeof Scene3DType>) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') { setNear(true); return }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); io.disconnect() }
    }, { rootMargin: '400px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="h-full w-full">
      {near ? <LazyScene3D {...props} /> : <div className="h-full w-full rounded-4xl bg-gradient-to-b from-orange/5 to-transparent" aria-hidden="true" />}
    </div>
  )
}
