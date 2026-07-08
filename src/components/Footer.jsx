import { NavLink } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { FaInstagram, FaFacebookF, FaPinterestP, FaLinkedinIn } from 'react-icons/fa'
import { useAppContext } from '../context/AppContext.jsx'
import services from '../data/services.js'

export default function Footer() {
  const { business } = useAppContext()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark text-secondary" aria-label="Site footer">
      <div className="container-custom py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo & about */}
        <div>
          <span className="font-heading text-2xl font-bold text-white">Dhruvi Interior</span>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Crafting timeless, luxury interiors for homes and businesses since 2013.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {[
              { icon: FaInstagram, url: business.socials.instagram, label: 'Instagram' },
              { icon: FaFacebookF, url: business.socials.facebook, label: 'Facebook' },
              { icon: FaPinterestP, url: business.socials.pinterest, label: 'Pinterest' },
              { icon: FaLinkedinIn, url: business.socials.linkedin, label: 'LinkedIn' },
            ].map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-600 hover:bg-accent hover:border-accent hover:text-dark transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {[
              ['Home', '/'],
              ['About Us', '/about'],
              ['Portfolio', '/portfolio'],
              ['Gallery', '/gallery'],
              ['Contact', '/contact'],
            ].map(([label, path]) => (
              <li key={path}>
                <NavLink to={path} className="hover:text-accent transition-colors">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <NavLink to="/services" className="hover:text-accent transition-colors">
                  {s.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3.5 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
              <span>{business.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-accent shrink-0" />
              <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="hover:text-accent transition-colors">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-accent shrink-0" />
              <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors">
                {business.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {year} Dhruvi Interior. All rights reserved.</p>
          <NavLink to="/privacy-policy" className="hover:text-accent transition-colors">
            Privacy Policy
          </NavLink>
        </div>
      </div>
    </footer>
  )
}
