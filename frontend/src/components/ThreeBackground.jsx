import React, { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

/* ── Sakura Petal Particles ── */
function SakuraPetals() {
  const meshRef = useRef()
  const count = 200

  const [positions, velocities, rotations] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    const rot = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40
      pos[i * 3 + 1] = Math.random() * 20 + 5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40
      vel[i * 3] = (Math.random() - 0.5) * 0.003
      vel[i * 3 + 1] = -(Math.random() * 0.008 + 0.003)
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003
      rot[i] = Math.random() * Math.PI * 2
    }
    return [pos, vel, rot]
  }, [])

  useFrame(() => {
    if (!meshRef.current) return
    const posArr = meshRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      posArr[i * 3] += velocities[i * 3] + Math.sin(Date.now() * 0.001 + i) * 0.002
      posArr[i * 3 + 1] += velocities[i * 3 + 1]
      posArr[i * 3 + 2] += velocities[i * 3 + 2]
      if (posArr[i * 3 + 1] < -5) {
        posArr[i * 3 + 1] = 18 + Math.random() * 5
        posArr[i * 3] = (Math.random() - 0.5) * 40
        posArr[i * 3 + 2] = (Math.random() - 0.5) * 40
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#ffb7c5" size={0.08} sizeAttenuation transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  )
}

/* ── Golden Particle Field ── */
function GoldenParticles() {
  const meshRef = useRef()
  const count = 400

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25
      pos[i * 3 + 2] = (Math.random() - 0.5) * 35
    }
    return pos
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.012
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.008) * 0.04
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#d4a843" size={0.03} sizeAttenuation transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  )
}

/* ── Torii Gate ── */
function ToriiGate({ scrollProgress }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime
      groupRef.current.position.y = -2 + scrollProgress * 5
      groupRef.current.rotation.y = scrollProgress * Math.PI * 0.15 + Math.sin(t * 0.2) * 0.02
      groupRef.current.position.z = -8 + scrollProgress * 12
      const s = 1 - scrollProgress * 0.3
      groupRef.current.scale.set(s, s, s)
    }
  })

  return (
    <group ref={groupRef} position={[0, -2, -8]}>
      {/* Left pillar */}
      <mesh position={[-2.5, 1.5, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 4, 12]} />
        <meshStandardMaterial color="#c42f3a" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Right pillar */}
      <mesh position={[2.5, 1.5, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 4, 12]} />
        <meshStandardMaterial color="#c42f3a" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Top beam (kasagi) */}
      <mesh position={[0, 3.7, 0]}>
        <boxGeometry args={[6.5, 0.2, 0.4]} />
        <meshStandardMaterial color="#c42f3a" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Secondary beam (nuki) */}
      <mesh position={[0, 2.8, 0]}>
        <boxGeometry args={[5.5, 0.15, 0.25]} />
        <meshStandardMaterial color="#c42f3a" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Top ornament */}
      <mesh position={[0, 3.95, 0]} rotation={[0, 0, Math.PI / 6]}>
        <boxGeometry args={[7, 0.1, 0.45]} />
        <meshStandardMaterial color="#8b1a1a" roughness={0.4} metalness={0.5} />
      </mesh>
      {/* Gold details */}
      <mesh position={[0, 3.2, 0.15]}>
        <boxGeometry args={[1.2, 0.6, 0.05]} />
        <meshStandardMaterial color="#d4a843" roughness={0.2} metalness={0.7} />
      </mesh>
    </group>
  )
}

/* ── University Building ── */
function UniversityBuilding({ scrollProgress }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime
      const appear = Math.max(0, (scrollProgress - 0.1) * 2)
      groupRef.current.position.y = -6 + appear * 4
      groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.03
      groupRef.current.scale.setScalar(Math.min(1, appear * 1.2))
    }
  })

  return (
    <Float speed={0.3} rotationIntensity={0.02} floatIntensity={0.1}>
      <group ref={groupRef} position={[4, -6, -5]}>
        {/* Main building */}
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[3, 3, 2]} />
          <meshStandardMaterial color="#1a0a2e" transparent opacity={0.8} roughness={0.2} metalness={0.5} />
        </mesh>
        {/* Glass facade */}
        <mesh position={[0, 1.5, 1.01]}>
          <planeGeometry args={[2.8, 2.7]} />
          <meshStandardMaterial color="#a8d4f0" transparent opacity={0.2} metalness={0.9} />
        </mesh>
        {/* Roof */}
        <mesh position={[0, 3.15, 0]}>
          <boxGeometry args={[3.4, 0.12, 2.3]} />
          <meshStandardMaterial color="#d4a843" metalness={0.6} roughness={0.2} />
        </mesh>
        {/* Windows (grid) */}
        {[0, 1, 2].map(row => [0, 1, 2].map(col => (
          <mesh key={`${row}-${col}`} position={[-0.9 + col * 0.9, 0.7 + row * 0.85, 1.02]}>
            <planeGeometry args={[0.5, 0.5]} />
            <meshStandardMaterial color="#6eb5ff" transparent opacity={0.15 + Math.random() * 0.15} emissive="#4a90d9" emissiveIntensity={0.3} />
          </mesh>
        )))}
        {/* Entrance */}
        <mesh position={[0, 0.15, 1.02]}>
          <planeGeometry args={[0.8, 0.8]} />
          <meshStandardMaterial color="#d4a843" transparent opacity={0.2} emissive="#d4a843" emissiveIntensity={0.4} />
        </mesh>
      </group>
    </Float>
  )
}

/* ── Globe ── */
function FloatingGlobe({ scrollProgress }) {
  const meshRef = useRef()
  const wireRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.08
      meshRef.current.rotation.x = Math.sin(t * 0.05) * 0.1
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = t * 0.06
      wireRef.current.rotation.z = Math.sin(t * 0.03) * 0.05
      const appear = Math.max(0, scrollProgress - 0.3) * 3
      wireRef.current.parent.position.x = 3.5 - appear * 2
      wireRef.current.parent.position.y = appear * 2
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.8}>
      <group position={[3.5, 0, -3]}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1.8, 32, 32]} />
          <meshStandardMaterial color="#1a0a2e" transparent opacity={0.35} roughness={0.8} />
        </mesh>
        <mesh ref={wireRef}>
          <sphereGeometry args={[1.85, 20, 20]} />
          <meshStandardMaterial color="#d4a843" wireframe transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

/* ── Scroll-Aware Camera ── */
function ScrollCamera({ scrollProgress }) {
  const { camera } = useThree()

  useFrame(() => {
    camera.position.y = scrollProgress * -2
    camera.position.z = 8 - scrollProgress * 3
    camera.lookAt(0, scrollProgress * -1, 0)
  })

  return null
}

/* ── Main Export ── */
export default function ThreeBackground() {
  const [scrollProgress, setScrollProgress] = React.useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(Math.min(1, scrollTop / (docHeight || 1)))
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="three-bg">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#d4a843" />
        <pointLight position={[-10, -5, 5]} intensity={0.25} color="#ffb7c5" />
        <pointLight position={[0, 5, -10]} intensity={0.15} color="#7b2d8e" />

        <Stars radius={50} depth={50} count={1200} factor={2} saturation={0.1} fade speed={0.4} />
        <GoldenParticles />
        <SakuraPetals />
        <ToriiGate scrollProgress={scrollProgress} />
        <UniversityBuilding scrollProgress={scrollProgress} />
        <FloatingGlobe scrollProgress={scrollProgress} />
        <ScrollCamera scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  )
}
