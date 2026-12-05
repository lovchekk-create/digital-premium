import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const milestones = [
  {
    quarter: 'Q1 2026',
    title: 'Genesis',
    items: ['Platform launch', 'Core protocol deployment', 'Initial community building'],
    status: 'completed',
  },
  {
    quarter: 'Q2 2026',
    title: 'Expansion',
    items: ['Cross-chain bridge v1', 'Developer SDK release', 'Strategic partnerships'],
    status: 'active',
  },
  {
    quarter: 'Q3 2026',
    title: 'Scale',
    items: ['Layer 2 mainnet', 'Mobile app launch', 'Governance token TGE'],
    status: 'upcoming',
  },
  {
    quarter: 'Q4 2026',
    title: 'Maturity',
    items: ['Enterprise solutions', 'Global compliance', 'Ecosystem fund launch'],
    status: 'upcoming',
  },
  {
    quarter: 'Q1 2027',
    title: 'Dominance',
    items: ['AI integration', 'Quantum-resistant upgrade', 'Metaverse expansion'],
    status: 'upcoming',
  },
]

function TimelineItem({ milestone, index, isLast }) {
  const isCompleted = milestone.status === 'completed'
  const isActive = milestone.status === 'active'

  return (
    <motion.div
      className="relative flex gap-8 md:gap-12"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          className={`w-4 h-4 rounded-full border-2 z-10 ${
            isCompleted
              ? 'bg-neon-violet border-neon-violet'
              : isActive
              ? 'bg-electric-blue border-electric-blue animate-pulse'
              : 'bg-transparent border-lavender/30'
          }`}
          whileInView={isActive ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        {!isLast && (
          <div className={`w-px flex-1 mt-2 ${
            isCompleted ? 'bg-neon-violet/50' : 'bg-lavender/10'
          }`} />
        )}
      </div>

      <div className="pb-12">
        <span className={`text-sm font-medium tracking-wider ${
          isCompleted ? 'text-neon-violet' : isActive ? 'text-electric-blue' : 'text-lavender/40'
        }`}>
          {milestone.quarter}
        </span>
        <h3 className="text-2xl font-bold font-display text-white mt-1 mb-4">
          {milestone.title}
        </h3>
        <ul className="space-y-2">
          {milestone.items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-lavender/50">
              <div className={`w-1.5 h-1.5 rounded-full ${
                isCompleted ? 'bg-neon-violet' : isActive ? 'bg-electric-blue' : 'bg-lavender/20'
              }`} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-deep-purple/10 to-bg pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          label="Roadmap"
          title="The Path Forward"
          subtitle="A carefully crafted journey from genesis to global dominance, with each milestone bringing us closer to the future."
        />

        <div className="mt-16">
          {milestones.map((milestone, i) => (
            <TimelineItem
              key={milestone.quarter}
              milestone={milestone}
              index={i}
              isLast={i === milestones.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
