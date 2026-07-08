import SEO from '../components/SEO.jsx'
import Hero from '../components/home/Hero.jsx'
import AboutPreview from '../components/home/AboutPreview.jsx'
import ServicesPreview from '../components/home/ServicesPreview.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import FeaturedProjects from '../components/home/FeaturedProjects.jsx'
import Stats from '../components/home/Stats.jsx'
import FAQ from '../components/home/FAQ.jsx'
import ContactCTA from '../components/home/ContactCTA.jsx'

export default function Home() {
  return (
    <>
      <SEO
        title="Dhruvi Interior | Luxury Interior Design Studio"
        description="Dhruvi Interior crafts bespoke, luxury interiors for homes and commercial spaces. Explore our portfolio and book a free consultation today."
      />
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <FeaturedProjects />
      <Stats />
      <FAQ />
      <ContactCTA />
    </>
  )
}
