import { motion } from 'framer-motion'
import GlassCard from './GlassCard'
import SectionHeading from './SectionHeading'

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-neon-violet">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Decentralized Core',
    description: 'Built on cutting-edge blockchain infrastructure with zero compromise on security or speed.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-blue">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Lightning Performance',
    description: 'Sub-second finality with throughput that scales to millions of transactions per second.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-lavender">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Quantum Resistant',
    description: 'Future-proof cryptography designed to withstand the next generation of computing threats.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-deep-purple/20 to-bg pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="About Digital"
          title="Redefining the Digital Frontier"
          subtitle="We are building the infrastructure for the next generation of the internet — where ownership, privacy, and innovation converge."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {features.map((feature, i) => (
            <GlassCard key={feature.title} delay={i * 0.15}>
              <div className="mb-6 p-3 rounded-xl bg-white/5 inline-block">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-display">
                {feature.title}
              </h3>
              <p className="text-lavender/50 leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>

        <motion.div
          className="mt-20 grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <div className="aspect-square rounded-3xl glass-strong overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-violet/20 via-transparent to-electric-blue/20" />
              <div className="absolute inset-4 rounded-2xl border border-white/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-8xl font-bold font-display text-gradient opacity-20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                >
                  D
                </motion.div>
              </div>
              <motion.div
                className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-neon-violet/20 blur-3xl"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-electric-blue/20 blur-3xl"
                animate={{ scale: [1.5, 1, 1.5], opacity: [0.6, 0.3, 0.6] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
              A New Paradigm of{' '}
              <span className="text-gradient">Digital Ownership</span>
            </h3>
            <p className="text-lavender/50 leading-relaxed mb-6">
              DIGITAL is not just a platform — it is a movement. We are creating an ecosystem 
              where creators, developers, and users unite under a shared vision of a truly 
              decentralized future.
            </p>
            <p className="text-lavender/50 leading-relaxed mb-8">
              Every line of code, every design decision, every interaction is crafted with 
              precision and purpose. This is the standard we set. This is DIGITAL.
            </p>
            <div className="flex gap-8">
              {[
                { value: '10M+', label: 'Transactions' },
                { value: '150+', label: 'Countries' },
                { value: '99.9%', label: 'Uptime' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-gradient font-display">{stat.value}</div>
                  <div className="text-sm text-lavender/40 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
