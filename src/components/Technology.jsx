import { useRef, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, Line } from '@react-three/drei'
import * as THREE from 'three'
import SectionHeading from './SectionHeading'

function TechStructure() {
  const groupRef = useRef()

  const outerPoints = useMemo(() => {
    const pts = []
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(angle) * 2.5, Math.sin(angle) * 2.5, 0))
    }
    return pts
  }, [])

  const innerPoints = useMemo(() => {
    const pts = []
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, 0.3))
    }
    return pts
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = t * 0.08
    groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.05
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer ring */}
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh>
          <torusGeometry args={[2, 0.015, 16, 100]} />
          <meshBasicMaterial color="#8B35FF" transparent opacity={0.5} />
        </mesh>
      </Float>

      {/* Middle ring - horizontal */}
      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.25}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.4, 0.012, 16, 100]} />
          <meshBasicMaterial color="#536BFF" transparent opacity={0.4} />
        </mesh>
      </Float>

      {/* Inner ring - vertical */}
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.2}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.8, 0.01, 16, 100]} />
          <meshBasicMaterial color="#C7A5FF" transparent opacity={0.35} />
        </mesh>
      </Float>

      {/* Outer nodes */}
      {outerPoints.map((point, i) => (
        <Float key={i} speed={0.8 + i * 0.1} rotationIntensity={0.15} floatIntensity={0.2}>
          <mesh position={point}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#8B35FF' : '#536BFF'} />
          </mesh>
        </Float>
      ))}

      {/* Inner nodes */}
      {innerPoints.map((point, i) => (
        <Float key={`inner-${i}`} speed={1 + i * 0.1} rotationIntensity={0.2} floatIntensity={0.15}>
          <mesh position={point}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshBasicMaterial color="#C7A5FF" />
          </mesh>
        </Float>
      ))}

      {/* Connecting lines - outer */}
      {outerPoints.length > 0 && (
        <Line
          points={[...outerPoints, outerPoints[0]]}
          color="#8B35FF"
          lineWidth={0.5}
          transparent
          opacity={0.2}
        />
      )}
      
      {/* Connecting lines - inner */}
      {innerPoints.length > 0 && (
        <Line
          points={[...innerPoints, innerPoints[0]]}
          color="#536BFF"
          lineWidth={0.5}
          transparent
          opacity={0.2}
        />
      )}

      {/* Center glow */}
      <mesh>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshBasicMaterial color="#8B35FF" transparent opacity={0.8} />
      </mesh>
    </group>
  )
}

function TechCanvas() {
  return (
    <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#8B35FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#536BFF" />
        <TechStructure />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}

const techFeatures = [
  {
    title: 'Layer 2 Scaling',
    description: 'Zero-knowledge rollups enabling 100,000+ TPS with Ethereum-level security.',
  },
  {
    title: 'Cross-Chain Bridge',
    description: 'Seamless interoperability across 20+ blockchains with atomic swaps.',
  },
  {
    title: 'Smart Contract Engine',
    description: 'Next-generation VM with formal verification and gas optimization.',
  },
  {
    title: 'Decentralized Storage',
    description: 'Distributed data layer with redundancy and encryption by default.',
  },
]

export default function Technology() {
  return (
    <section id="technology" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-deep-purple/20 to-bg pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Technology"
          title="Engineered for Tomorrow"
          subtitle="Our technology stack represents the pinnacle of blockchain engineering, designed to power the decentralized future."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-4"
          >
            <TechCanvas />
          </motion.div>

          <div className="space-y-4">
            {techFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="glass rounded-2xl p-5 group hover:border-neon-violet/30 transition-all duration-300"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ x: 6 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-violet/20 to-electric-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-neon-violet" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1 font-display">
                      {feature.title}
                    </h3>
                    <p className="text-lavender/50 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
