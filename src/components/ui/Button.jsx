import { motion } from 'framer-motion'

/**
 * Reusable animated button.
 * variant: 'primary' | 'outline'
 * as: 'button' | 'a' — renders an <a> when href is provided
 */
export default function Button({ children, variant = 'primary', href, onClick, type = 'button', className = '', ...rest }) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-outline'
  const Comp = href ? motion.a : motion.button

  const props = href
    ? { href, ...rest }
    : { type, onClick, ...rest }

  return (
    <Comp
      className={`${base} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      {...props}
    >
      {children}
    </Comp>
  )
}
