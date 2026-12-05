import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function GlassCapsule() {
  const meshRef = useRef()
  const { mouse } = useThree()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.y = t * 0.1
    meshRef.current.rotation.x = Math.sin(t * 0.15) * 0.05
    meshRef.current.position.y = Math.sin(t * 0.2) * 0.15
    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, mouse.x * 0.1, 0.03)
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={[0.7, 1.3, 0.7]} position={[0, 0, -1]}>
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
  const baseY = position[1]

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime * speed
    meshRef.current.rotation.x = t * 0.2
    meshRef.current.rotation.y = t * 0.15
    meshRef.current.position.y = baseY + Math.sin(t) * 0.2
  })

  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.4}>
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
    beamsRef.current.rotation.z = state.clock.elapsedTime * 0.03
  })

  return (
    <group ref={beamsRef} position={[0, 0, -3]}>
      {[...Array(6)].map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <planeGeometry args={[0.015, 12]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#8B35FF' : '#536BFF'}
            transparent
            opacity={0.1}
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
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#8B35FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#536BFF" />
      <pointLight position={[0, 5, 5]} intensity={0.6} color="#C7A5FF" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        color="#8B35FF"
      />

      <GlassCapsule />
      
      <FloatingShape position={[-4, 1.5, -3]} scale={0.25} color="#536BFF" speed={1.2} />
      <FloatingShape position={[4, -1, -2]} scale={0.2} color="#8B35FF" speed={1.5} />
      <FloatingShape position={[-3, -2, -1]} scale={0.18} color="#C7A5FF" speed={1.3} />
      <FloatingShape position={[3.5, 2, -4]} scale={0.22} color="#8B35FF" speed={1} />

      <LightBeams />

      <Sparkles
        count={80}
        scale={[12, 8, 6]}
        size={1.5}
        speed={0.2}
        color="#C7A5FF"
        opacity={0.4}
      />

      <Environment preset="night" />
    </>
  )
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
