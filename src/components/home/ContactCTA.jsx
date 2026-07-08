import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { fadeUp, viewportOnce } from '../../utils/animations.js'

export default function ContactCTA() {
  return (
    <section
      className="relative py-20 bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&q=80')" }}
    >
      <div className="absolute inset-0 bg-dark/85" />
      <motion.div
        className="relative container-custom text-center text-white max-w-2xl mx-auto"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <h2 className="text-3xl md:text-4xl font-heading font-semibold mb-4">
          Ready to Transform Your Space?
        </h2>
        <p className="text-gray-300 mb-8">
          Book a free consultation with our design team and take the first step toward the interior you've been imagining.
        </p>
        <a href="/contact" className="btn-primary">
          Get Your Free Quote <ArrowRight size={18} />
        </a>
      </motion.div>
    </section>
  )
}
