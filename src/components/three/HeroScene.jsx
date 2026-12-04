import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PointMaterial, Points } from '@react-three/drei'
import { AdditiveBlending, MathUtils, NormalBlending } from 'three'

// The live hero backdrop: a flattened particle shell with a slowly turning
// wireframe core. Deliberately tiny — no lights, no models, no textures, no
// post-processing. `frameloop` pauses all rendering when the hero is off
// screen or the tab is hidden.
const PARTICLE_COUNT = 1400

function createParticleField(count) {
  const positions = new Float32Array(count * 3)
  let seed = 1337
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  for (let i = 0; i < count; i += 1) {
    const y = random() * 2 - 1
    const angle = random() * Math.PI * 2
    const radius = 2.2 + random() * 1.5
    const ring = Math.sqrt(1 - y * y)

    positions[i * 3] = Math.cos(angle) * ring * radius
    positions[i * 3 + 1] = y * radius * 0.7
    positions[i * 3 + 2] = Math.sin(angle) * ring * radius
  }

  return positions
}

function Scene({ accent, isDark, onReady }) {
  const root = useRef(null)
  const core = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const announced = useRef(false)
  const positions = useMemo(() => createParticleField(PARTICLE_COUNT), [])
  const { size } = useThree()

  // Anchors the scene slightly right of centre so the wireframe peeks past the
  // hero photo on wide layouts. Recomputed on Canvas resize only.
  const baseX = size.width >= 720 ? 0.9 : 0
  const baseY = size.height >= 560 ? 0 : 0.12

  useEffect(() => {
    // Touch devices have no hovering cursor to react to.
    if (window.matchMedia('(hover: none)').matches) return undefined

    const onPointerMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  useFrame((state, delta) => {
    // Only report ready once a frame has actually been painted, so the static
    // fallback keeps showing if the scene mounts while the hero is off screen.
    if (!announced.current) {
      announced.current = true
      onReady()
    }

    const step = Math.min(delta, 0.05)
    const { x, y } = pointer.current
    const { elapsedTime } = state.clock

    if (root.current) {
      root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -y * 0.24, 3, step)
      root.current.rotation.y = MathUtils.damp(root.current.rotation.y, x * 0.34, 3, step)
      root.current.position.x = MathUtils.damp(root.current.position.x, baseX + x * 0.18, 3, step)
      root.current.position.y = MathUtils.damp(root.current.position.y, baseY - y * 0.12, 3, step)
    }

    if (core.current) {
      core.current.rotation.y += step * 0.1
      core.current.rotation.x = Math.sin(elapsedTime * 0.22) * 0.12
    }
  })

  return (
    <group ref={root} position={[baseX, baseY, 0]}>
      <Points positions={positions}>
        <PointMaterial
          color={accent}
          size={isDark ? 0.045 : 0.038}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.9 : 0.72}
          depthWrite={false}
          blending={isDark ? AdditiveBlending : NormalBlending}
        />
      </Points>

      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial
            color={accent}
            wireframe
            transparent
            opacity={isDark ? 0.2 : 0.14}
          />
        </mesh>
        <mesh scale={1.75} rotation={[0.5, 0.7, 0]}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color={accent}
            wireframe
            transparent
            opacity={isDark ? 0.09 : 0.07}
          />
        </mesh>
      </group>
    </group>
  )
}

export default function HeroScene({ accent, isDark, active, onReady }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      gl={{
        antialias: false,
        alpha: true,
        stencil: false,
        powerPreference: 'high-performance',
      }}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.setClearAlpha(0)
      }}
    >
      <Scene accent={accent} isDark={isDark} onReady={onReady} />
    </Canvas>
  )
}
