import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { slideInLeft, slideInRight, viewportOnce } from '../../utils/animations.js'

const points = [
  'Over 12 years of design excellence',
  '500+ homes and offices transformed',
  'In-house execution & quality control',
  'Transparent pricing, zero hidden costs',
]

export default function AboutPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          className="relative"
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80"
            alt="Elegant bedroom interior crafted by Dhruvi Interior"
            className="rounded-2xl shadow-luxury w-full h-[420px] object-cover"
            loading="lazy"
          />
          <div className="absolute -bottom-8 -right-6 bg-primary text-white rounded-2xl p-6 shadow-luxury hidden sm:block">
            <p className="text-3xl font-heading font-bold">12+</p>
            <p className="text-xs uppercase tracking-wider text-secondary">Years of Excellence</p>
          </div>
        </motion.div>

        <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="eyebrow mb-3">About Dhruvi Interior</p>
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-5">
            Where Thoughtful Design Meets Impeccable Craftsmanship
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We are a full-service interior design studio dedicated to creating spaces that feel as good as they look. Our team blends functional planning with a refined aesthetic sensibility to deliver interiors that are unmistakably yours.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 mb-8">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-gray-700">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                {point}
              </li>
            ))}
          </ul>
          <a href="/about" className="btn-primary">
            Discover Our Story <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
