# GLB prop drop-in slots

`src/components/Scene3D.tsx` builds the microphone, location pin, ticket card, streetlight, pothole, bin and tap as simple Three.js meshes. To use real models, export GLBs with these names:

```
mic.glb
location-pin.glb
ticket-card.glb
streetlight.glb
pothole.glb
garbage-bin.glb
```

Load one with `useGLTF` from `@react-three/drei`:

```tsx
import { useGLTF } from '@react-three/drei'

function Mic() {
  const { scene } = useGLTF('/models/mic.glb')
  return <primitive object={scene} />
}
```

Preload large models with `useGLTF.preload('/models/mic.glb')`. Keep them under ~200 KB each with compressed textures; the scene already lazy-loads and reduces particle counts on mobile.
