import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO.jsx'
import services from '../data/services.js'
import { fadeUp, viewportOnce } from '../utils/animations.js'

export default function Services() {
  return (
    <>
      <SEO
        title="Our Services | Dhruvi Interior"
        description="Explore Dhruvi Interior's full range of services — modular kitchens, living rooms, bedrooms, office and commercial interiors, furniture and lighting design."
      />

      <section
        className="relative h-[45vh] min-h-[340px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524634126442-357e0eac3c14?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative text-center text-white">
          <p className="eyebrow !text-accent mb-3">What We Offer</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Our Services</h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-luxury transition-all duration-300"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                whileHover={{ y: -6 }}
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-secondary text-primary mb-4 -mt-14 relative z-10 border-4 border-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{service.description}</p>
                  <a href="/contact" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all">
                    Learn More <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>
    </>
  )
}
