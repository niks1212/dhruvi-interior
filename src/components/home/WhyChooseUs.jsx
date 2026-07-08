import { motion } from 'framer-motion'
import { Award, Wallet, Clock, HeartHandshake } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewportOnce } from '../../utils/animations.js'

const reasons = [
  { icon: Award, title: 'Award-Winning Design', desc: 'Recognised for design excellence and innovative space planning.' },
  { icon: Wallet, title: 'Transparent Pricing', desc: 'Clear, itemised quotes with no hidden costs at any stage.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'Structured project management that respects your timeline.' },
  { icon: HeartHandshake, title: 'Dedicated Support', desc: 'A single point of contact from concept through to handover.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Design Excellence, Delivered With Care"
          description="We combine creative vision with disciplined execution to make your project a genuinely enjoyable experience."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              className="text-center p-6 rounded-2xl border border-gray-100 hover:border-accent hover:shadow-luxury transition-all duration-300"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              whileHover={{ y: -6 }}
            >
              <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center rounded-full bg-secondary text-primary">
                <Icon size={28} />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
