import { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import SEO from '../components/SEO.jsx'
import galleryData from '../data/gallery.js'
import { scaleIn, viewportOnce } from '../utils/animations.js'

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const slides = galleryData.map((g) => ({ src: g.image, title: g.title }))

  return (
    <>
      <SEO
        title="Gallery | Dhruvi Interior"
        description="Explore our extensive photo gallery of luxury interior design projects — kitchens, living rooms, bedrooms, offices and more."
      />

      <section
        className="relative h-[45vh] min-h-[340px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative text-center text-white">
          <p className="eyebrow !text-accent mb-3">Inspiration</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Gallery</h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryData.map((item, i) => (
            <motion.button
              key={item.id}
              className="group relative rounded-xl overflow-hidden aspect-square"
              custom={i % 8}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              onClick={() => setLightboxIndex(i)}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-colors" />
            </motion.button>
          ))}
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
