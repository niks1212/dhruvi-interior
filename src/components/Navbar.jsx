import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useAppContext } from '../context/AppContext.jsx'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { mobileMenuOpen, setMobileMenuOpen, business } = useAppContext()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
  }, [mobileMenuOpen])

  const linkClass = ({ isActive }) =>
    `relative font-medium text-sm tracking-wide transition-colors duration-300 ${
      isActive ? 'text-primary' : scrolled ? 'text-dark hover:text-primary' : 'text-white hover:text-accent'
    }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-custom flex items-center justify-between" aria-label="Primary navigation">
        <NavLink to="/" className="flex items-center gap-2" aria-label="Dhruvi Interior home">
          <span className={`font-heading text-2xl md:text-3xl font-bold tracking-wide ${scrolled ? 'text-primary' : 'text-white'}`}>
            Dhruvi
          </span>
          <span className={`font-body text-xs uppercase tracking-[0.3em] ${scrolled ? 'text-dark' : 'text-secondary'}`}>
            Interior
          </span>
        </NavLink>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} className={linkClass} end={link.path === '/'}>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${business.phone.replace(/\s/g, '')}`}
            className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
              scrolled ? 'border-primary text-primary hover:bg-primary hover:text-white' : 'border-white text-white hover:bg-white hover:text-primary'
            }`}
          >
            <Phone size={16} /> Call Now
          </a>
          <a
            href={`https://wa.me/${business.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full bg-[#25D366] text-white hover:opacity-90 transition-opacity"
          >
            <FaWhatsapp size={16} /> WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden p-2 rounded-md ${scrolled ? 'text-dark' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={28} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-dark/95 backdrop-blur-sm flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between container-custom py-5">
              <span className="font-heading text-2xl font-bold text-white">Dhruvi Interior</span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="text-white p-2">
                <X size={28} />
              </button>
            </div>
            <ul className="flex flex-col items-center justify-center flex-grow gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-heading text-white hover:text-accent transition-colors"
                  >
                    {link.name}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="flex items-center justify-center gap-4 pb-10">
              <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="btn-outline !text-white !border-white">
                <Phone size={16} /> Call Now
              </a>
              <a
                href={`https://wa.me/${business.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !bg-[#25D366]"
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
