import { motion } from 'framer-motion'
import { Target, Eye, Sparkles } from 'lucide-react'
import SEO from '../components/SEO.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import team, { timeline } from '../data/team.js'
import { fadeUp, slideInLeft, slideInRight, viewportOnce } from '../utils/animations.js'

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Dhruvi Interior"
        description="Learn about Dhruvi Interior's story, vision, mission and the experienced team behind our award-winning interior design projects."
      />

      {/* Page header */}
      <section
        className="relative h-[45vh] min-h-[340px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative text-center text-white">
          <p className="eyebrow !text-accent mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">Our Story, Vision & Values</h1>
        </div>
      </section>

      {/* Company story */}
      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-14 items-center">
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80"
              alt="Dhruvi Interior design studio workspace"
              className="rounded-2xl shadow-luxury w-full h-[420px] object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="eyebrow mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-5">
              Founded on a Simple Belief: Great Design Improves Everyday Life
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dhruvi Interior started in 2013 as a small design studio in Shirur, Pune with a single goal: to make thoughtful, high-quality interior design accessible without compromising on craftsmanship.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Over a decade later, we've grown into a full-service studio with an in-house execution team, but our founding philosophy remains unchanged — every space we design should feel deeply personal to the people who live or work in it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision / Mission / Experience */}
      <section className="section-padding bg-secondary">
        <div className="container-custom grid md:grid-cols-3 gap-8">
          {[
            { icon: Eye, title: 'Our Vision', desc: 'To be the most trusted name in interior design across Maharashtra, known for design integrity and craftsmanship.' },
            { icon: Target, title: 'Our Mission', desc: 'To create functional, beautiful spaces through collaborative design and transparent execution.' },
            { icon: Sparkles, title: 'Our Experience', desc: '12+ years and 500+ projects across residential, commercial and hospitality interiors.' },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-luxury transition-shadow"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center rounded-full bg-primary text-white">
                <Icon size={26} />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading eyebrow="Our Journey" title="Company Timeline" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/40 md:-translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-10 pl-12 md:pl-0 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <div className="absolute left-4 md:left-1/2 top-1.5 w-3 h-3 rounded-full bg-primary md:-translate-x-1/2 ring-4 ring-secondary" />
                  <div className="md:w-1/2" />
                  <div className="md:w-1/2 bg-secondary rounded-xl p-5">
                    <p className="text-accent font-heading font-bold text-lg mb-1">{item.year}</p>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionHeading eyebrow="Meet The Team" title="The People Behind The Designs" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="text-center group"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <div className="rounded-2xl overflow-hidden mb-4 shadow-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-semibold">{member.name}</h4>
                <p className="text-sm text-primary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
