import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export const BUSINESS = {
  name: 'Dhruvi Interior',
  tagline: 'Crafting Timeless Interiors, Designed Around You',
  phone: '+91 77984 03406',
  phoneRaw: '917798403406',
  email: 'hello@dhruviinterior.com',
  address: 'A/P Khandale, Tal. Shirur, Dist. Pune, Maharashtra',
  mapEmbed:
    'https://maps.google.com/maps?q=Khandale%2C%20Shirur%2C%20Pune%2C%20Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    pinterest: 'https://pinterest.com',
    linkedin: 'https://linkedin.com',
  },
}

export function AppProvider({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <AppContext.Provider value={{ mobileMenuOpen, setMobileMenuOpen, business: BUSINESS }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}
