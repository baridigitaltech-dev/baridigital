import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'

type SpherePalette = {
  core: string
  emissive: string
  wireA: string
  wireB: string
  nodeA: string
  nodeB: string
  nodeC: string
  lineA: string
  lineB: string
  lightA: string
  lightB: string
  lightC: string
}

const darkPalette: SpherePalette = {
  core: '#2a2a2a',
  emissive: '#d4d4d4',
  wireA: '#f5f5f5',
  wireB: '#a3a3a3',
  nodeA: '#ffffff',
  nodeB: '#cfcfcf',
  nodeC: '#8a8a8a',
  lineA: '#e5e5e5',
  lineB: '#9ca3af',
  lightA: '#ffffff',
  lightB: '#d4d4d4',
  lightC: '#a3a3a3',
}

const lightPalette: SpherePalette = {
  core: '#2563eb',
  emissive: '#1d4ed8',
  wireA: '#0284c7',
  wireB: '#93c5fd',
  nodeA: '#1d4ed8',
  nodeB: '#0ea5e9',
  nodeC: '#1e3a8a',
  lineA: '#2563eb',
  lineB: '#0891b2',
  lightA: '#2563eb',
  lightB: '#0ea5e9',
  lightC: '#bfdbfe',
}

function NetworkSphere({
  reduceMotion,
  palette,
}: {
  reduceMotion: boolean
  palette: SpherePalette
}) {
  const group = useRef<THREE.Group>(null)
  const outer = useRef<THREE.Mesh>(null)

  const nodes = useMemo(() => {
    const points: THREE.Vector3[] = []
    const count = reduceMotion ? 14 : 28
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      const r = 1.22
      points.push(
        new THREE.Vector3(
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi),
          r * Math.cos(phi),
        ),
      )
    }
    return points
  }, [reduceMotion])

  const lineObjects = useMemo(() => {
    return nodes.slice(0, Math.floor(nodes.length / 2)).map((a, i) => {
      const b = nodes[(i * 3 + 7) % nodes.length]
      const geometry = new THREE.BufferGeometry().setFromPoints([a, b])
      const material = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? palette.lineA : palette.lineB,
        transparent: true,
        opacity: 0.3,
      })
      return new THREE.Line(geometry, material)
    })
  }, [nodes, palette.lineA, palette.lineB])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    if (!reduceMotion) {
      group.current.rotation.y = t * 0.12 + state.pointer.x * 0.2
      group.current.rotation.x = Math.sin(t * 0.18) * 0.08 + state.pointer.y * 0.1
      if (outer.current) outer.current.rotation.y = -t * 0.16
    }
  })

  return (
    <group ref={group}>
      <Float speed={reduceMotion ? 0 : 1.15} rotationIntensity={0.12} floatIntensity={0.4}>
        <mesh>
          <icosahedronGeometry args={[0.92, 2]} />
          <meshStandardMaterial
            color={palette.core}
            emissive={palette.emissive}
            emissiveIntensity={0.55}
            metalness={0.78}
            roughness={0.16}
            transparent
            opacity={0.95}
          />
        </mesh>
        <mesh ref={outer}>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshBasicMaterial color={palette.wireA} transparent opacity={0.22} wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshBasicMaterial color={palette.wireB} transparent opacity={0.08} wireframe />
        </mesh>
      </Float>

      {nodes.map((pos, i) => {
        const color = i % 3 === 0 ? palette.nodeA : i % 3 === 1 ? palette.nodeB : palette.nodeC
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.05} />
          </mesh>
        )
      })}

      {lineObjects.map((obj, i) => (
        <primitive key={`line-${i}`} object={obj} />
      ))}
    </group>
  )
}

function Scene({
  reduceMotion,
  palette,
}: {
  reduceMotion: boolean
  palette: SpherePalette
}) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 3, 4]} intensity={28} color={palette.lightA} distance={16} />
      <pointLight position={[-3, 1, -2]} intensity={18} color={palette.lightB} distance={14} />
      <pointLight position={[0, 4, 2]} intensity={12} color={palette.lightC} distance={12} />
      {!reduceMotion && (
        <Stars radius={40} depth={28} count={180} factor={2} saturation={0} fade speed={0.3} />
      )}
      <NetworkSphere reduceMotion={reduceMotion} palette={palette} />
    </>
  )
}

function FallbackVisual() {
  return (
    <div className="relative mx-auto aspect-square h-full w-full">
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-electric/35 via-purple/30 to-cyan/25 blur-2xl" />
      <div className="absolute inset-[28%] rounded-full border border-cyan/30 bg-gradient-to-br from-electric/50 to-purple/40 shadow-soft" />
    </div>
  )
}

class SphereErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

export function HeroSphere() {
  const reduceMotion = Boolean(useReducedMotion())
  const { theme } = useTheme()
  const palette = theme === 'light' ? lightPalette : darkPalette

  const canUseWebGL =
    typeof window !== 'undefined' &&
    (() => {
      try {
        const canvas = document.createElement('canvas')
        return Boolean(
          canvas.getContext('webgl2') ||
            canvas.getContext('webgl') ||
            canvas.getContext('experimental-webgl'),
        )
      } catch {
        return false
      }
    })()

  if (!canUseWebGL) return <FallbackVisual />

  return (
    <div className="relative h-full w-full overflow-hidden">
      <SphereErrorBoundary fallback={<FallbackVisual />}>
        <Suspense fallback={<FallbackVisual />}>
          <Canvas
            key={theme}
            dpr={[1, 1.6]}
            camera={{ position: [0, 0.2, 4.2], fov: 38, near: 0.1, far: 100 }}
            gl={{
              antialias: true,
              alpha: true,
              premultipliedAlpha: false,
              powerPreference: 'high-performance',
              failIfMajorPerformanceCaveat: false,
            }}
            onCreated={({ gl, camera }) => {
              gl.setClearColor(0x000000, 0)
              gl.domElement.style.background = 'transparent'
              camera.lookAt(0, 0, 0)
            }}
            style={{ width: '100%', height: '100%', background: 'transparent', touchAction: 'none' }}
          >
            <Scene reduceMotion={reduceMotion} palette={palette} />
          </Canvas>
        </Suspense>
      </SphereErrorBoundary>
    </div>
  )
}
