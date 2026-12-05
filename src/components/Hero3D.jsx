import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function GlassCapsule() {
  const meshRef = useRef()
  const { mouse } = useThree()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.y = t * 0.15
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1
    meshRef.current.position.y = Math.sin(t * 0.3) * 0.2
    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, mouse.x * 0.2, 0.05)
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={[1, 1.8, 1]}>
        <capsuleGeometry args={[1, 2, 32, 64]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          thickness={0.5}
          chromaticAberration={0.05}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.3}
          temporalDistortion={0.1}
          ior={1.5}
          color="#8B35FF"
          attenuationColor="#536BFF"
          attenuationDistance={2}
          transmission={0.95}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  )
}

function FloatingShape({ position, scale, color, speed }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime * speed
    meshRef.current.rotation.x = t * 0.3
    meshRef.current.rotation.y = t * 0.2
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.3
  })

  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.3}
          chromaticAberration={0.03}
          ior={1.4}
          color={color}
          transmission={0.9}
          roughness={0.15}
          metalness={0.05}
        />
      </mesh>
    </Float>
  )
}

function LightBeams() {
  const beamsRef = useRef()

  useFrame((state) => {
    if (!beamsRef.current) return
    beamsRef.current.rotation.z = state.clock.elapsedTime * 0.05
  })

  return (
    <group ref={beamsRef}>
      {[...Array(6)].map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]} position={[0, 0, -2]}>
          <planeGeometry args={[0.02, 15]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#8B35FF' : '#536BFF'}
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8B35FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#536BFF" />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#C7A5FF" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#8B35FF"
        castShadow
      />

      <GlassCapsule />
      
      <FloatingShape position={[-3, 1, -2]} scale={0.4} color="#536BFF" speed={1.5} />
      <FloatingShape position={[3, -1, -1]} scale={0.3} color="#8B35FF" speed={2} />
      <FloatingShape position={[-2, -2, 0]} scale={0.25} color="#C7A5FF" speed={1.8} />
      <FloatingShape position={[2.5, 2, -3]} scale={0.35} color="#8B35FF" speed={1.2} />

      <LightBeams />

      <Sparkles
        count={100}
        scale={[10, 10, 5]}
        size={2}
        speed={0.3}
        color="#C7A5FF"
        opacity={0.5}
      />

      <Environment preset="night" />
    </>
  )
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
