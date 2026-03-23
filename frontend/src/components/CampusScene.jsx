import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Text, OrbitControls, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function CampusBuilding({ position, color, scale = 1, label }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.1
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        {/* Main building */}
        <mesh>
          <boxGeometry args={[1 * scale, 1.5 * scale, 0.8 * scale]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.7}
            roughness={0.2}
            metalness={0.5}
          />
        </mesh>
        {/* Glass panels */}
        <mesh position={[0, 0, 0.41 * scale]}>
          <planeGeometry args={[0.9 * scale, 1.3 * scale]} />
          <meshStandardMaterial
            color="#a8d4f0"
            transparent
            opacity={0.3}
            metalness={0.8}
          />
        </mesh>
        {/* Roof accent */}
        <mesh position={[0, 0.85 * scale, 0]}>
          <boxGeometry args={[1.1 * scale, 0.08 * scale, 0.9 * scale]} />
          <meshStandardMaterial color="#d4a843" metalness={0.6} />
        </mesh>
      </group>
    </Float>
  )
}

function CherryTree({ position }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 0.6, 8]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
      {/* Blossoms */}
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.35, 12, 12]} />
        <MeshDistortMaterial
          color="#ffb7c5"
          transparent
          opacity={0.7}
          distort={0.3}
          speed={2}
          roughness={0.8}
        />
      </mesh>
    </group>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#0a0612" transparent opacity={0.3} />
    </mesh>
  )
}

function ConnectionLines() {
  const ref = useRef()

  useFrame((state) => {
    if (ref.current) {
      ref.current.material.opacity = 0.15 + Math.sin(state.clock.elapsedTime) * 0.05
    }
  })

  const points = [
    new THREE.Vector3(-3, 0, 0),
    new THREE.Vector3(-1, 0.5, 0),
    new THREE.Vector3(1, 0.3, 0),
    new THREE.Vector3(3.5, 0, 0),
  ]
  const curve = new THREE.CatmullRomCurve3(points)
  const tubeGeom = new THREE.TubeGeometry(curve, 32, 0.02, 8, false)

  return (
    <mesh ref={ref} geometry={tubeGeom}>
      <meshStandardMaterial color="#d4a843" transparent opacity={0.15} />
    </mesh>
  )
}

export default function CampusScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 8, 5]} intensity={0.6} color="#d4a843" />
      <pointLight position={[-5, 3, -5]} intensity={0.3} color="#7b2d8e" />
      <spotLight position={[0, 10, 0]} intensity={0.3} angle={0.4} penumbra={0.8} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.4}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.2}
      />

      {/* Fukuoka Campus */}
      <CampusBuilding position={[-3.5, 0, 0]} color="#2d1b4e" scale={1.2} label="Fukuoka" />
      {/* Tokyo Campus */}
      <CampusBuilding position={[0, 0, -1]} color="#1a0a2e" scale={1.4} label="Tokyo" />
      {/* Kobe Campus */}
      <CampusBuilding position={[3.5, 0, 0.5]} color="#3e2662" scale={1} label="Kobe" />

      {/* Cherry blossom trees */}
      <CherryTree position={[-2, -0.5, 1]} />
      <CherryTree position={[1.5, -0.5, 1.5]} />
      <CherryTree position={[-4.5, -0.5, 0.5]} />
      <CherryTree position={[4.5, -0.5, 1]} />

      <ConnectionLines />
      <Ground />
    </Canvas>
  )
}
