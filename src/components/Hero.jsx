import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Hero3D from './Hero3D'
import MagneticButton from './MagneticButton'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Hero3D />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg z-[1]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-violet/10 via-transparent to-transparent z-[1]" />

      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ opacity, y, scale }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="inline-block text-neon-violet text-sm font-medium tracking-[0.4em] uppercase mb-6">
            Welcome to the future
          </span>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold font-display tracking-tight mb-6"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-gradient">THE FUTURE</span>
          <br />
          <span className="shimmer-text">IS DIGITAL.</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-lavender/60 max-w-2xl mx-auto mb-10 font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          A new dimension of digital innovation. Where technology meets art, 
          and the impossible becomes reality.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <MagneticButton variant="primary" onClick={() => scrollTo('#about')}>
            Explore
          </MagneticButton>
          <MagneticButton variant="secondary" onClick={() => scrollTo('#ecosystem')}>
            Discover More
          </MagneticButton>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-lavender/30 flex items-start justify-center p-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div className="w-1 h-2 bg-lavender/60 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
