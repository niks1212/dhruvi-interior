import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import SEO from '../components/SEO.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import { fadeUp, slideInLeft, slideInRight, viewportOnce } from '../utils/animations.js'

// EmailJS config — replace with your own Service ID, Template ID and Public Key
// from https://www.emailjs.com/ before going live.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const { business } = useAppContext()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (data) => {
    setError('')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          from_phone: data.phone,
          from_email: data.email,
          message: data.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setSubmitted(true)
      reset()
    } catch (err) {
      setError('Something went wrong sending your message. Please call or WhatsApp us directly.')
    }
  }

  return (
    <>
      <SEO
        title="Contact Us | Dhruvi Interior"
        description="Get in touch with Dhruvi Interior for a free interior design consultation. Call, WhatsApp or send us a message and we'll get back to you shortly."
      />

      <section
        className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative text-center text-white">
          <p className="eyebrow !text-accent mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Contact Us</h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-14">
          {/* Contact form */}
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="eyebrow mb-3">Send a Message</p>
            <h2 className="text-3xl font-semibold mb-6">Let's Discuss Your Project</h2>

            {submitted ? (
              <div className="flex items-start gap-3 bg-secondary rounded-xl p-6">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-dark">Thank you for reaching out!</p>
                  <p className="text-sm text-gray-600 mt-1">Our team will get back to you within 24 hours.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark mb-1.5">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="Your name"
                    {...register('name', { required: 'Name is required' })}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-dark mb-1.5">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="+91 77984 03406"
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: { value: /^[0-9+\-\s]{7,15}$/, message: 'Enter a valid phone number' },
                    })}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark mb-1.5">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="you@example.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
                    })}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark mb-1.5">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                    {...register('message', { required: 'Please tell us a little about your project' })}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto disabled:opacity-60">
                  {isSubmitting ? 'Sending…' : 'Send Message'} <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Business info + map */}
          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 flex items-center justify-center rounded-full bg-secondary text-primary shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark">Studio Address</p>
                  <p className="text-sm text-gray-600">{business.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 flex items-center justify-center rounded-full bg-secondary text-primary shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark">Call Us</p>
                  <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="text-sm text-gray-600 hover:text-primary">
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 flex items-center justify-center rounded-full bg-secondary text-primary shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark">Email Us</p>
                  <a href={`mailto:${business.email}`} className="text-sm text-gray-600 hover:text-primary">
                    {business.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mb-8">
              <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="btn-outline flex-1">
                <Phone size={16} /> Call Now
              </a>
              <a
                href={`https://wa.me/${business.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !bg-[#25D366] flex-1"
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md h-72">
              <iframe
                title="Dhruvi Interior studio location"
                src={business.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
