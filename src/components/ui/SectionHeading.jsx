import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/animations.js'

export default function SectionHeading({ eyebrow, title, description, center = true }) {
  return (
    <motion.div
      className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-12`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl md:text-4xl font-semibold text-dark leading-tight">{title}</h2>
      {description && <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>}
    </motion.div>
  )
}
