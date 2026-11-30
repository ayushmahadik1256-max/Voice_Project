import { lazy, Suspense } from 'react'
import type Scene3DType from './Scene3D'

const Scene3D = lazy(() => import('./Scene3D'))

export default function LazyScene3D(props: React.ComponentProps<typeof Scene3DType>) {
  return (
    <Suspense fallback={<div className="h-full w-full animate-pulse rounded-4xl bg-orange/5" aria-hidden="true" />}>
      <Scene3D {...props} />
    </Suspense>
  )
}
