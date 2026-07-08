import { motion } from 'framer-motion'
import useCounter from '../../hooks/useCounter.js'
import { fadeUp, viewportOnce } from '../../utils/animations.js'

const stats = [
  { end: 500, suffix: '+', label: 'Projects Completed' },
  { end: 12, suffix: '+', label: 'Years of Experience' },
  { end: 480, suffix: '+', label: 'Happy Clients' },
  { end: 25, suffix: '', label: 'Design Awards' },
]

function StatItem({ end, suffix, label, index }) {
  const { ref, count } = useCounter(end)
  return (
    <motion.div
      ref={ref}
      className="text-center"
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <p className="text-4xl md:text-5xl font-heading font-bold text-white">
        {count}{suffix}
      </p>
      <p className="mt-2 text-sm uppercase tracking-widest text-secondary/80">{label}</p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section
      className="relative py-20 bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80')" }}
    >
      <div className="absolute inset-0 bg-primary/90" />
      <div className="relative container-custom grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map((stat, i) => (
          <StatItem key={stat.label} {...stat} index={i} />
        ))}
      </div>
    </section>
  )
}
