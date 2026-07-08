import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useAppContext } from '../../context/AppContext.jsx'

export default function Hero() {
  const { business } = useAppContext()

  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80')",
        }}
        role="img"
        aria-label="Luxury living room interior designed by Dhruvi Interior"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/80" />

      <div className="relative z-10 container-custom text-center text-white">
        <motion.p
          className="eyebrow !text-accent mb-5"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Premium Interior Design Studio
        </motion.p>
        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Crafting Timeless Interiors, <span className="text-accent">Designed Around You</span>
        </motion.h1>
        <motion.p
          className="mt-6 text-base md:text-lg text-gray-200 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          From concept to completion, Dhruvi Interior turns houses into homes and offices into brands — with meticulous craftsmanship at every step.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <a href="/contact" className="btn-primary">
            Book Free Consultation <ArrowRight size={18} />
          </a>
          <a
            href={`https://wa.me/${business.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !border-white !text-white hover:!bg-white hover:!text-dark"
          >
            <FaWhatsapp size={18} /> Chat on WhatsApp
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 border-white/60 flex items-start justify-center p-1.5"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-hidden="true"
      >
        <div className="w-1.5 h-1.5 bg-white rounded-full" />
      </motion.div>
    </section>
  )
}
