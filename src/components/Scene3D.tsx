import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Sparkles } from '@react-three/drei'
import { useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { useIsMobile, usePrefersReducedMotion } from '../lib/motion'

export type SceneVariant = 'hero' | 'problem' | 'speak' | 'ticket' | 'repaired'

function Mic() {
  return (
    <group>
      <mesh castShadow><capsuleGeometry args={[0.32, 0.55, 6, 18]} /><meshStandardMaterial color="#FF7A1A" roughness={0.25} metalness={0.55} emissive="#FF7A1A" emissiveIntensity={0.25} /></mesh>
      <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.1, 0.13, 0.35, 20]} /><meshStandardMaterial color="#6E2600" metalness={0.6} roughness={0.3} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.46, 0.035, 10, 40]} /><meshStandardMaterial color="#FFB020" emissive="#FFB020" emissiveIntensity={0.6} /></mesh>
    </group>
  )
}

function Pin() {
  return (
    <group>
      <mesh position={[0, 0.4, 0]}><sphereGeometry args={[0.42, 28, 28]} /><meshStandardMaterial color="#6E2600" roughness={0.3} /></mesh>
      <mesh position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.42, 0.9, 28]} /><meshStandardMaterial color="#FF7A1A" /></mesh>
      <mesh position={[0, 0.4, 0.38]}><sphereGeometry args={[0.15, 20, 20]} /><meshStandardMaterial color="#FFF0E2" emissive="#FFB020" emissiveIntensity={0.2} /></mesh>
    </group>
  )
}

function Ticket() {
  return (
    <group rotation={[0.1, -0.45, 0.05]}>
      <mesh castShadow><boxGeometry args={[1.7, 1.05, 0.08]} /><meshStandardMaterial color="#FFF0E2" roughness={0.4} /></mesh>
      <mesh position={[0, 0.3, 0.046]}><boxGeometry args={[1.5, 0.16, 0.02]} /><meshStandardMaterial color="#FF7A1A" emissive="#FF7A1A" emissiveIntensity={0.25} /></mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.4, -0.1 - i * 0.18, 0.046]}><boxGeometry args={[0.9 - i * 0.18, 0.07, 0.02]} /><meshStandardMaterial color="#6E2600" transparent opacity={0.35} /></mesh>
      ))}
      <mesh position={[0.62, -0.2, 0.046]}><circleGeometry args={[0.16, 24]} /><meshStandardMaterial color="#A84300" emissive="#FFB020" emissiveIntensity={0.45} /></mesh>
    </group>
  )
}

function Streetlight({ on = false }: { on?: boolean }) {
  return (
    <group>
      <mesh position={[0, 0.8, 0]} castShadow><cylinderGeometry args={[0.07, 0.09, 1.8, 14]} /><meshStandardMaterial color="#6E2600" metalness={0.5} roughness={0.4} /></mesh>
      <mesh position={[0.32, 1.65, 0]} rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.06, 0.06, 0.7, 12]} /><meshStandardMaterial color="#6E2600" /></mesh>
      <mesh position={[0.66, 1.6, 0]}><sphereGeometry args={[0.2, 20, 20]} /><meshStandardMaterial color={on ? '#FFD9B8' : '#B85A1A'} emissive={on ? '#FFB020' : '#6E2600'} emissiveIntensity={on ? 2.4 : 0} /></mesh>
      {on && <pointLight position={[0.66, 1.5, 0]} intensity={3} distance={4} color="#FFB020" />}
    </group>
  )
}

function Pothole() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.85, 0]}>
      <torusGeometry args={[0.52, 0.16, 10, 28]} />
      <meshStandardMaterial color="#8A3600" roughness={1} />
    </mesh>
  )
}

function Bin() {
  return (
    <group position={[0, -0.55, 0]}>
      <mesh castShadow><cylinderGeometry args={[0.38, 0.3, 0.7, 18]} /><meshStandardMaterial color="#A84300" roughness={0.6} /></mesh>
      <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.42, 0.42, 0.1, 18]} /><meshStandardMaterial color="#6E2600" /></mesh>
      <mesh position={[0, 0.75, 0]}><sphereGeometry args={[0.25, 16, 16]} /><meshStandardMaterial color="#FFB020" /></mesh>
    </group>
  )
}

function Rig({ progressRef, mobile }: { progressRef?: MutableRefObject<number>; mobile: boolean }) {
  useFrame((state, delta) => {
    const p = progressRef?.current ?? 0
    const targetZ = 9 - p * 2.6
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 3, delta)
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * (mobile ? 0.08 : 0.22), 3, delta)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.12 + p * 0.3, 3, delta)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

function TiltGroup({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!ref.current || reduced) return
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, state.pointer.x * 0.22, 4, delta)
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -state.pointer.y * 0.14, 4, delta)
  })
  return <group ref={ref}>{children}</group>
}

export default function Scene3D({ variant = 'hero', progressRef, className }: { variant?: SceneVariant; progressRef?: MutableRefObject<number>; className?: string }) {
  const mobile = useIsMobile()
  const reduced = usePrefersReducedMotion()
  const positions = useMemo(() => (mobile ? [-1.6, 1.6, 0] : [-2.7, 2.7, 0]), [mobile])
  const count = mobile ? 12 : 34

  return (
    <Canvas className={className} dpr={[1, mobile ? 1.25 : 1.75]} camera={{ position: [0, 0, 9], fov: 42 }} gl={{ antialias: !mobile, alpha: true }} shadows={false}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFE6D1" />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#FFB020" distance={12} />
      <Rig progressRef={progressRef} mobile={mobile} />
      <TiltGroup reduced={reduced}>
        {variant === 'hero' && (
          <>
            <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.2} floatIntensity={0.6}><group position={[positions[0], 0.5, 0]}><Mic /></group></Float>
            <Float speed={reduced ? 0 : 1.1} rotationIntensity={0.25} floatIntensity={0.5}><group position={[positions[1], -0.4, -1]}><Pin /></group></Float>
            <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.3} floatIntensity={0.8}><group position={[0, -1.5, 1]} scale={0.75}><Ticket /></group></Float>
          </>
        )}
        {variant === 'problem' && (
          <>
            <group position={[positions[0], -1.3, 0]} scale={1.1}><Streetlight /></group>
            <group position={[0.2, -0.4, 0]}><Pothole /></group>
            <group position={[positions[1], -1.2, 0]}><Bin /></group>
          </>
        )}
        {variant === 'speak' && (
          <>
            <Float speed={reduced ? 0 : 1.2} floatIntensity={0.6}><group scale={1.4}><Mic /></group></Float>
            <mesh position={[0, -2, -1]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.4, 1.45, 48]} /><meshBasicMaterial color="#FF7A1A" transparent opacity={0.35} /></mesh>
            <mesh position={[0, -2, -1]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.1, 2.14, 48]} /><meshBasicMaterial color="#FFB020" transparent opacity={0.2} /></mesh>
          </>
        )}
        {variant === 'ticket' && (
          <Float speed={reduced ? 0 : 1.3} rotationIntensity={0.18} floatIntensity={0.5}><group scale={1.5}><Ticket /></group></Float>
        )}
        {variant === 'repaired' && (
          <>
            <group position={[positions[0], -1.3, 0]} scale={1.1}><Streetlight on /></group>
            <group position={[positions[1], -1.2, 0]}><Bin /></group>
          </>
        )}
        {!reduced && <Sparkles count={count} scale={[8, 5, 3]} size={mobile ? 2 : 3} speed={0.3} color="#FF7A1A" opacity={0.55} />}
        <ContactShadows position={[0, -2.05, 0]} opacity={0.18} scale={12} blur={2.8} far={4} color="#6E2600" />
      </TiltGroup>
    </Canvas>
  )
}
