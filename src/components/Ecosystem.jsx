import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment } from '@react-three/drei'
import SectionHeading from './SectionHeading'

function EcosystemShape({ type }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.x = t * 0.15
    meshRef.current.rotation.y = t * 0.2
  })

  const geometries = {
    innovation: <octahedronGeometry args={[1.2, 0]} />,
    technology: <torusKnotGeometry args={[0.9, 0.35, 100, 16]} />,
    community: <dodecahedronGeometry args={[1.2, 0]} />,
  }

  const colors = {
    innovation: '#8B35FF',
    technology: '#536BFF',
    community: '#C7A5FF',
  }

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={1.2}>
        {geometries[type]}
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.5}
          chromaticAberration={0.05}
          ior={1.5}
          color={colors[type]}
          transmission={0.9}
          roughness={0.1}
          metalness={0.1}
        />
      </mesh>
    </Float>
  )
}

function MiniCanvas({ type }) {
  return (
    <div className="w-full h-56 mb-6 rounded-xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#8B35FF" />
        <pointLight position={[-5, -5, -5]} intensity={0.6} color="#536BFF" />
        <EcosystemShape type={type} />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}

const cards = [
  {
    type: 'innovation',
    title: 'Innovation',
    description: 'Pushing boundaries with breakthrough technologies that redefine what is possible in the digital space.',
    gradient: 'from-neon-violet/20 to-transparent',
  },
  {
    type: 'technology',
    title: 'Technology',
    description: 'Enterprise-grade infrastructure built for scale, security, and seamless integration across all platforms.',
    gradient: 'from-electric-blue/20 to-transparent',
  },
  {
    type: 'community',
    title: 'Community',
    description: 'A global network of visionaries, creators, and builders united by a shared passion for the future.',
    gradient: 'from-lavender/20 to-transparent',
  },
]

function EcosystemCard({ card, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="glass rounded-3xl p-6 h-full relative overflow-hidden"
        animate={{
          scale: hovered ? 1.02 : 1,
          borderColor: hovered ? 'rgba(139, 53, 255, 0.3)' : 'rgba(255, 255, 255, 0.08)',
        }}
        transition={{ duration: 0.3 }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        <div className="relative z-10">
          <MiniCanvas type={card.type} />
          
          <h3 className="text-2xl font-bold font-display text-white mb-3">
            {card.title}
          </h3>
          <p className="text-lavender/50 leading-relaxed text-sm">
            {card.description}
          </p>

          <motion.div
            className="mt-6 flex items-center gap-2 text-neon-violet text-sm font-medium"
            animate={{ x: hovered ? 8 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <span>Learn more</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-deep-purple/10 to-bg pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="The Ecosystem"
          title="Three Pillars of Excellence"
          subtitle="Every aspect of DIGITAL is designed to work in perfect harmony, creating an ecosystem greater than the sum of its parts."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <EcosystemCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
