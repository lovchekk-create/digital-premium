import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MagneticButton({ children, className = '', onClick, variant = 'primary' }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPosition({ x: x * 0.3, y: y * 0.3 })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const baseStyles = 'relative px-8 py-4 rounded-full font-medium text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer overflow-hidden'
  
  const variants = {
    primary: 'bg-gradient-to-r from-neon-violet to-electric-blue text-white glow-violet hover:shadow-[0_0_60px_rgba(139,53,255,0.5)]',
    secondary: 'glass text-white border border-white/20 hover:border-neon-violet/50 hover:bg-white/10',
    outline: 'border border-neon-violet/50 text-lavender hover:bg-neon-violet/10 hover:border-neon-violet',
  }

  return (
    <motion.button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-electric-blue to-neon-violet opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  )
}
