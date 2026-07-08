import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { useAppContext } from '../context/AppContext.jsx'

export default function WhatsAppButton() {
  const { business } = useAppContext()
  return (
    <motion.a
      href={`https://wa.me/${business.phoneRaw}?text=Hi%20Dhruvi%20Interior%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-luxury"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <FaWhatsapp size={28} />
    </motion.a>
  )
}
