import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import SEO from '../components/SEO.jsx'
import portfolioData, { categories } from '../data/portfolio.js'
import { scaleIn, viewportOnce } from '../utils/animations.js'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? portfolioData
        : portfolioData.filter((p) => p.category === activeCategory),
    [activeCategory]
  )

  const slides = filtered.map((p) => ({ src: p.image, title: p.title }))

  return (
    <>
      <SEO
        title="Portfolio | Dhruvi Interior"
        description="Browse Dhruvi Interior's portfolio of completed kitchen, bedroom, living room, office, commercial and villa interior projects."
      />

      <section
        className="relative h-[45vh] min-h-[340px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative text-center text-white">
          <p className="eyebrow !text-accent mb-3">Our Work</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Portfolio</h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors duration-300 ${
                  activeCategory === cat
                    ? 'bg-primary text-white border-primary'
                    : 'border-gray-300 text-gray-600 hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {filtered.map((project, i) => (
                <motion.button
                  key={project.id}
                  layout
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9 }}
                  viewport={viewportOnce}
                  onClick={() => setLightboxIndex(i)}
                  className="group relative w-full break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-luxury block mb-6"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-left">
                    <p className="text-xs uppercase tracking-widest text-accent mb-1">{project.category}</p>
                    <h3 className="font-heading text-white text-lg font-semibold">{project.title}</h3>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
      />
    </>
  )
}
