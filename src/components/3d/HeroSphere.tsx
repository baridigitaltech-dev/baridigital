import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'

function NetworkSphere({ reduceMotion }: { reduceMotion: boolean }) {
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
        color: i % 2 === 0 ? '#287BFF' : '#965BFF',
        transparent: true,
        opacity: 0.3,
      })
      return new THREE.Line(geometry, material)
    })
  }, [nodes])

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
            color="#6D4AFF"
            emissive="#965BFF"
            emissiveIntensity={0.65}
            metalness={0.72}
            roughness={0.14}
            transparent
            opacity={0.95}
          />
        </mesh>
        <mesh ref={outer}>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.2} wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshBasicMaterial color="#287BFF" transparent opacity={0.07} wireframe />
        </mesh>
      </Float>

      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#22D3EE' : i % 3 === 1 ? '#965BFF' : '#287BFF'}
            emissive={i % 3 === 0 ? '#22D3EE' : i % 3 === 1 ? '#965BFF' : '#287BFF'}
            emissiveIntensity={1.15}
          />
        </mesh>
      ))}

      {lineObjects.map((obj, i) => (
        <primitive key={`line-${i}`} object={obj} />
      ))}
    </group>
  )
}

function Scene({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 3, 4]} intensity={32} color="#287BFF" distance={16} />
      <pointLight position={[-3, 1, -2]} intensity={22} color="#965BFF" distance={14} />
      <pointLight position={[0, 4, 2]} intensity={12} color="#22D3EE" distance={12} />
      {!reduceMotion && (
        <Stars radius={40} depth={28} count={180} factor={2} saturation={0} fade speed={0.3} />
      )}
      <NetworkSphere reduceMotion={reduceMotion} />
    </>
  )
}

function FallbackVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-electric/35 via-purple/30 to-cyan/25 blur-2xl" />
      <div className="absolute inset-[28%] rounded-full border border-cyan/30 bg-gradient-to-br from-[#6D4AFF]/70 to-purple/50 shadow-[0_0_50px_rgba(150,91,255,0.35)]" />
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
            <Scene reduceMotion={reduceMotion} />
          </Canvas>
        </Suspense>
      </SphereErrorBoundary>
    </div>
  )
}
