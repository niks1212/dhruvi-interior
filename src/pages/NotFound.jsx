import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import SEO from '../components/SEO.jsx'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | Dhruvi Interior" description="The page you are looking for could not be found." />
      <section className="min-h-[70vh] flex items-center justify-center bg-secondary">
        <motion.div
          className="text-center container-custom"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-heading text-8xl md:text-9xl font-bold text-primary">404</p>
          <h1 className="text-2xl md:text-3xl font-semibold mt-4 mb-3">Page Not Found</h1>
          <p className="text-gray-600 max-w-md mx-auto mb-8">
            The page you're looking for doesn't exist or may have been moved. Let's get you back home.
          </p>
          <a href="/" className="btn-primary">
            <Home size={18} /> Back to Home
          </a>
        </motion.div>
      </section>
    </>
  )
}
