import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import services from '../../data/services.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewportOnce } from '../../utils/animations.js'

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <SectionHeading
          eyebrow="What We Do"
          title="Comprehensive Interior Design Services"
          description="From a single room refresh to full-scale commercial fit-outs, we bring expertise across every category of interior design."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 8).map((service, i) => {
            const Icon = service.icon
            return (
              <motion.a
                href="/services"
                key={service.id}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-luxury transition-shadow duration-500"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent text-dark mb-3">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold flex items-center justify-between">
                    {service.title}
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                </div>
              </motion.a>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <a href="/services" className="btn-outline">View All Services</a>
        </div>
      </div>
    </section>
  )
}
