import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'

const DAY_MAP = '/textures/earth/day.jpg'

/** Stylized cyan digital Earth — continents glow cyan, oceans deep navy */
function DigitalEarth() {
  const dayMap = useTexture(DAY_MAP)

  useMemo(() => {
    dayMap.colorSpace = THREE.SRGBColorSpace
    dayMap.anisotropy = 16
  }, [dayMap])

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: false,
        uniforms: {
          uDay: { value: dayMap },
          uLight: { value: new THREE.Vector3(3.2, 1.4, 2.6).normalize() },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          varying vec3 vN;
          varying vec3 vW;
          void main() {
            vUv = uv;
            vec4 w = modelMatrix * vec4(position, 1.0);
            vW = w.xyz;
            vN = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uDay;
          uniform vec3 uLight;
          varying vec2 vUv;
          varying vec3 vN;
          varying vec3 vW;

          void main() {
            vec3 day = texture2D(uDay, vUv).rgb;
            float lum = dot(day, vec3(0.299, 0.587, 0.114));

            // Land vs ocean from Blue Marble hues
            float greenness = day.g - day.b * 0.55;
            float warmth = max(day.r, day.g) - day.b * 0.4;
            float land = smoothstep(0.02, 0.22, warmth + greenness * 0.35 + lum * 0.15);
            land = clamp(land, 0.0, 1.0);

            vec3 oceanCol = vec3(0.02, 0.045, 0.12);
            vec3 shallowCol = vec3(0.04, 0.12, 0.28);
            vec3 landCol = vec3(0.22, 0.62, 0.82);
            vec3 landHi = vec3(0.38, 0.78, 0.92);

            vec3 base = mix(oceanCol, shallowCol, smoothstep(0.08, 0.35, lum) * (1.0 - land));
            vec3 landTone = mix(landCol, landHi, smoothstep(0.25, 0.7, lum));
            vec3 color = mix(base, landTone, land);

            // Soft lighting — keep continents readable
            vec3 n = normalize(vN);
            float ndl = max(dot(n, normalize(uLight)), 0.0);
            color *= 0.62 + ndl * 0.48;
            color += land * vec3(0.08, 0.25, 0.35) * (0.18 + ndl * 0.22);

            // Subtle cyan limb only (no washed-out glow)
            vec3 viewDir = normalize(cameraPosition - vW);
            float fres = pow(1.0 - max(dot(viewDir, n), 0.0), 3.2);
            color += vec3(0.18, 0.55, 0.75) * fres * 0.28;

            gl_FragColor = vec4(color, 1.0);
          }
        `,
      }),
    [dayMap],
  )

  return (
    <mesh>
      <sphereGeometry args={[1, 128, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

/** Latitude / longitude grid like the reference */
function LatLongGrid() {
  const lines = useMemo(() => {
    const positions: number[] = []
    const push = (a: THREE.Vector3, b: THREE.Vector3) => {
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }

    const r = 1.004
    // Longitudes
    for (let i = 0; i < 24; i++) {
      const lon = (i / 24) * Math.PI * 2
      let prev: THREE.Vector3 | null = null
      for (let j = 0; j <= 48; j++) {
        const lat = (j / 48) * Math.PI - Math.PI / 2
        const p = new THREE.Vector3(
          Math.cos(lat) * Math.cos(lon) * r,
          Math.sin(lat) * r,
          Math.cos(lat) * Math.sin(lon) * r,
        )
        if (prev) push(prev, p)
        prev = p
      }
    }
    // Latitudes
    for (let i = 1; i < 12; i++) {
      const lat = (i / 12) * Math.PI - Math.PI / 2
      let prev: THREE.Vector3 | null = null
      for (let j = 0; j <= 64; j++) {
        const lon = (j / 64) * Math.PI * 2
        const p = new THREE.Vector3(
          Math.cos(lat) * Math.cos(lon) * r,
          Math.sin(lat) * r,
          Math.cos(lat) * Math.sin(lon) * r,
        )
        if (prev) push(prev, p)
        prev = p
      }
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return new THREE.LineSegments(
      geo,
      new THREE.LineBasicMaterial({
        color: '#5adfff',
        transparent: true,
        opacity: 0.14,
        toneMapped: false,
        depthWrite: false,
      }),
    )
  }, [])

  return <primitive object={lines} />
}

function Atmosphere() {
  const glow = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          color: { value: new THREE.Color('#2eb8e0') },
          power: { value: 3.6 },
          intensity: { value: 0.72 },
        },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vW;
          void main() {
            vN = normalize(normalMatrix * normal);
            vec4 w = modelMatrix * vec4(position, 1.0);
            vW = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 color; uniform float power; uniform float intensity;
          varying vec3 vN; varying vec3 vW;
          void main() {
            vec3 viewDir = normalize(cameraPosition - vW);
            float f = pow(1.0 - abs(dot(viewDir, normalize(vN))), power);
            gl_FragColor = vec4(color, clamp(f * intensity, 0.0, 1.0));
          }
        `,
      }),
    [],
  )

  const rim = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.FrontSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          color: { value: new THREE.Color('#8ef0ff') },
        },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vW;
          void main() {
            vN = normalize(normalMatrix * normal);
            vec4 w = modelMatrix * vec4(position, 1.0);
            vW = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 color;
          varying vec3 vN; varying vec3 vW;
          void main() {
            vec3 viewDir = normalize(cameraPosition - vW);
            float f = pow(1.0 - max(dot(viewDir, normalize(vN)), 0.0), 3.8);
            gl_FragColor = vec4(color, f * 0.32);
          }
        `,
      }),
    [],
  )

  return (
    <>
      <mesh scale={1.1}>
        <sphereGeometry args={[1, 64, 64]} />
        <primitive object={glow} attach="material" />
      </mesh>
      <mesh scale={1.02}>
        <sphereGeometry args={[1, 64, 64]} />
        <primitive object={rim} attach="material" />
      </mesh>
    </>
  )
}

function fibonacciSphere(count: number, radius: number) {
  const pts: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2
    const r = Math.sqrt(Math.max(1 - y * y, 0))
    const theta = golden * i
    pts.push(
      new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius),
    )
  }
  return pts
}

/**
 * Dense plexus + geodesic mesh matching the stock digital-globe look:
 * surface network + outer floating web clusters
 */
function NetworkField({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null)

  const layers = useMemo(() => {
    const uniquePositions = (geo: THREE.BufferGeometry) => {
      const pos = geo.getAttribute('position')
      const map = new Map<string, number[]>()
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i)
        const y = pos.getY(i)
        const z = pos.getZ(i)
        const key = `${x.toFixed(4)},${y.toFixed(4)},${z.toFixed(4)}`
        if (!map.has(key)) map.set(key, [x, y, z])
      }
      const arr = new Float32Array(map.size * 3)
      let i = 0
      for (const p of map.values()) {
        arr[i++] = p[0]
        arr[i++] = p[1]
        arr[i++] = p[2]
      }
      return arr
    }

    const makeGeodesic = (radius: number, detail: number, lineOpacity: number, pointSize: number) => {
      const geo = new THREE.IcosahedronGeometry(radius, detail)
      const lines = new THREE.LineSegments(
        new THREE.WireframeGeometry(geo),
        new THREE.LineBasicMaterial({
          color: '#5adfff',
          transparent: true,
          opacity: lineOpacity,
          toneMapped: false,
          depthWrite: false,
        }),
      )
      const pointsGeo = new THREE.BufferGeometry()
      pointsGeo.setAttribute('position', new THREE.BufferAttribute(uniquePositions(geo), 3))
      const points = new THREE.Points(
        pointsGeo,
        new THREE.PointsMaterial({
          color: '#d8fbff',
          size: pointSize,
          sizeAttenuation: true,
          transparent: true,
          opacity: 0.75,
          depthWrite: false,
          toneMapped: false,
          blending: THREE.AdditiveBlending,
        }),
      )
      return { lines, points }
    }

    const makePlexus = (radius: number, count: number, linkDist: number, opacity: number, pointSize: number) => {
      const pts = fibonacciSphere(count, radius)
      const positions: number[] = []
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (pts[i].distanceTo(pts[j]) < linkDist) {
            positions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
          }
        }
      }
      const lineGeo = new THREE.BufferGeometry()
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
      const lines = new THREE.LineSegments(
        lineGeo,
        new THREE.LineBasicMaterial({
          color: '#4fd2ff',
          transparent: true,
          opacity,
          toneMapped: false,
          depthWrite: false,
        }),
      )
      const pointsGeo = new THREE.BufferGeometry()
      const flat = new Float32Array(pts.length * 3)
      pts.forEach((p, i) => {
        flat[i * 3] = p.x
        flat[i * 3 + 1] = p.y
        flat[i * 3 + 2] = p.z
      })
      pointsGeo.setAttribute('position', new THREE.BufferAttribute(flat, 3))
      const points = new THREE.Points(
        pointsGeo,
        new THREE.PointsMaterial({
          color: '#b8f4ff',
          size: pointSize,
          sizeAttenuation: true,
          transparent: true,
          opacity: 0.7,
          depthWrite: false,
          toneMapped: false,
          blending: THREE.AdditiveBlending,
        }),
      )
      return { lines, points }
    }

    if (reduceMotion) {
      return [makeGeodesic(1.02, 1, 0.28, 0.016), makePlexus(1.12, 28, 0.42, 0.12, 0.012)]
    }

    // Lighter network so the hero stays butter-smooth with logo orbits
    return [
      makeGeodesic(1.015, 2, 0.3, 0.014),
      makePlexus(1.1, 48, 0.38, 0.14, 0.012),
      makePlexus(1.2, 28, 0.46, 0.09, 0.01),
    ]
  }, [reduceMotion])

  useFrame((state) => {
    if (!group.current || reduceMotion) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      child.rotation.y = t * (0.02 + i * 0.008) * (i % 2 === 0 ? 1 : -1)
    })
  })

  return (
    <group ref={group}>
      {layers.map((layer, i) => (
        <group key={i}>
          <primitive object={layer.lines} />
          <primitive object={layer.points} />
        </group>
      ))}
    </group>
  )
}

/** Soft concentric rings in 3D space (like the reference dashed circles) */
function OrbitRings({ reduceMotion }: { reduceMotion: boolean }) {
  const ref = useRef<THREE.Group>(null)

  useFrame((s) => {
    if (!ref.current || reduceMotion) return
    ref.current.rotation.z = s.clock.elapsedTime * 0.05
    ref.current.rotation.x = 0.35 + Math.sin(s.clock.elapsedTime * 0.2) * 0.04
  })

  return (
    <group ref={ref} rotation={[0.4, 0.2, 0.1]}>
      {[1.32, 1.48].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2, 0, i * 0.4]}>
          <ringGeometry args={[r, r + 0.005, 128]} />
          <meshBasicMaterial
            color="#5adfff"
            transparent
            opacity={0.1 - i * 0.03}
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function EarthSystem({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { gl } = useThree()
  const base = useRef({ x: 0.12, y: 0.55, z: -0.06 })
  const target = useRef({ x: 0.12, y: 0.55 })
  const hovering = useRef(false)
  const drag = useRef<{ active: boolean; lx: number; ly: number }>({
    active: false,
    lx: 0,
    ly: 0,
  })

  useEffect(() => {
    const el = gl.domElement

    const onMove = (e: PointerEvent) => {
      if (reduceMotion) return
      const rect = el.getBoundingClientRect()

      if (drag.current.active) {
        const dx = (e.clientX - drag.current.lx) * 0.005
        const dy = (e.clientY - drag.current.ly) * 0.005
        drag.current.lx = e.clientX
        drag.current.ly = e.clientY
        base.current.y += dx
        base.current.x = THREE.MathUtils.clamp(base.current.x + dy, -0.55, 0.75)
        target.current.x = base.current.x
        target.current.y = base.current.y
        return
      }

      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      hovering.current = true
      // Cursor drives tilt — globe looks toward the pointer
      target.current.x = base.current.x + -ny * 0.45
      target.current.y = base.current.y + nx * 0.7
    }

    const onLeave = () => {
      hovering.current = false
      drag.current.active = false
      target.current.x = base.current.x
      target.current.y = base.current.y
    }

    const onDown = (e: PointerEvent) => {
      drag.current.active = true
      drag.current.lx = e.clientX
      drag.current.ly = e.clientY
      el.setPointerCapture(e.pointerId)
    }

    const onUp = (e: PointerEvent) => {
      drag.current.active = false
      try {
        el.releasePointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [gl, reduceMotion])

  useFrame((_, dt) => {
    if (!group.current || reduceMotion) return

    // Slow idle spin when not hovering / dragging
    if (!hovering.current && !drag.current.active) {
      base.current.y += dt * 0.12
      target.current.y = base.current.y
      target.current.x = base.current.x
    } else if (hovering.current && !drag.current.active) {
      base.current.y = target.current.y
    }

    const t = 1 - Math.exp(-dt * 5)
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      target.current.x,
      t,
    )
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      target.current.y,
      t,
    )
    group.current.rotation.z = base.current.z
  })

  return (
    <group ref={group} position={[0, 0, 0]} rotation={[0.12, 0.55, -0.06]} scale={0.78}>
      <DigitalEarth />
      <LatLongGrid />
      <NetworkField reduceMotion={reduceMotion} />
      <Atmosphere />
      <OrbitRings reduceMotion={reduceMotion} />
    </group>
  )
}

function Scene({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <>
      <ambientLight intensity={0.1} />
      <directionalLight position={[3, 2, 4]} intensity={0.45} color="#e8f4ff" />
      <pointLight position={[-2, 1.5, -2]} intensity={7} color="#22d3ee" distance={16} />
      <pointLight position={[2.5, 0.5, 2]} intensity={4} color="#67e8f9" distance={12} />

      {!reduceMotion && (
        <Sparkles
          count={10}
          scale={2.8}
          size={1.4}
          speed={0.08}
          opacity={0.22}
          color="#9ae8ff"
        />
      )}

      <EarthSystem reduceMotion={reduceMotion} />
    </>
  )
}

function FallbackVisual() {
  return (
    <div className="relative mx-auto aspect-square h-full w-full">
      <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_35%_40%,rgba(46,203,255,0.28),transparent_58%)] blur-2xl" />
      <div className="absolute inset-[20%] rounded-full border border-cyan-300/25 bg-[radial-gradient(circle_at_30%_35%,#0e7490_0%,#0c4a6e_45%,#020617_100%)] shadow-[0_0_50px_rgba(34,211,238,0.2)]" />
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
        const c = document.createElement('canvas')
        return Boolean(
          c.getContext('webgl2') ||
            c.getContext('webgl') ||
            c.getContext('experimental-webgl'),
        )
      } catch {
        return false
      }
    })()

  if (!canUseWebGL) return <FallbackVisual />

  return (
    <div className="hero-globe relative mx-auto h-full w-full cursor-grab active:cursor-grabbing">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,transparent_62%)] blur-3xl"
        aria-hidden
      />
      <SphereErrorBoundary fallback={<FallbackVisual />}>
        <Suspense fallback={<FallbackVisual />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 3.75], fov: 34, near: 0.1, far: 160 }}
            gl={{
              antialias: true,
              alpha: true,
              premultipliedAlpha: true,
              powerPreference: 'high-performance',
              failIfMajorPerformanceCaveat: false,
            }}
            onCreated={({ gl, camera }) => {
              gl.setClearColor(0x000000, 0)
              gl.domElement.style.background = 'transparent'
              gl.toneMapping = THREE.NoToneMapping
              gl.outputColorSpace = THREE.SRGBColorSpace
              camera.position.set(0, 0, 3.75)
              camera.lookAt(0, 0, 0)
            }}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              background: 'transparent',
              touchAction: 'none',
            }}
          >
            <Scene reduceMotion={reduceMotion} />
          </Canvas>
        </Suspense>
      </SphereErrorBoundary>
    </div>
  )
}
