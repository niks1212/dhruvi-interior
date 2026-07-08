import { motion } from 'framer-motion'
import portfolio from '../../data/portfolio.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import { scaleIn, viewportOnce } from '../../utils/animations.js'

export default function FeaturedProjects() {
  const featured = portfolio.slice(0, 6)

  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Work"
          title="Featured Projects"
          description="A glimpse into recent transformations across residential and commercial spaces."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-luxury"
              custom={i}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs uppercase tracking-widest text-accent mb-1">{project.category}</p>
                <h3 className="font-heading text-lg font-semibold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a href="/portfolio" className="btn-primary">Explore Full Portfolio</a>
        </div>
      </div>
    </section>
  )
}
