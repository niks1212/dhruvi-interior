import SEO from '../components/SEO.jsx'
import { useAppContext } from '../context/AppContext.jsx'

export default function PrivacyPolicy() {
  const { business } = useAppContext()

  return (
    <>
      <SEO
        title="Privacy Policy | Dhruvi Interior"
        description="Read Dhruvi Interior's privacy policy to understand how we collect, use and protect your personal information."
      />

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <p className="eyebrow mb-3">Legal</p>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold mb-8">Privacy Policy</h1>

          <div className="prose prose-neutral max-w-none space-y-6 text-gray-600 leading-relaxed text-sm">
            <p>Last updated: January 2026</p>

            <div>
              <h2 className="text-xl font-semibold text-dark mb-2">1. Information We Collect</h2>
              <p>
                When you fill out our contact form or reach out via phone or WhatsApp, we collect your name, phone
                number, email address, and any project details you share with us. We do not collect information
                beyond what is necessary to respond to your enquiry.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-dark mb-2">2. How We Use Your Information</h2>
              <p>
                We use the information you provide solely to respond to your enquiry, schedule consultations, share
                project proposals, and provide updates related to services you have requested. We do not sell or
                rent your personal information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-dark mb-2">3. Data Security</h2>
              <p>
                We take reasonable technical and organisational measures to protect your personal information from
                unauthorised access, alteration, or disclosure.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-dark mb-2">4. Cookies</h2>
              <p>
                Our website may use cookies to improve browsing experience and analyse site traffic. You can disable
                cookies through your browser settings at any time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-dark mb-2">5. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party sites such as Google Maps or WhatsApp. We are not
                responsible for the privacy practices of these external sites.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-dark mb-2">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href={`mailto:${business.email}`} className="text-primary hover:underline">{business.email}</a>{' '}
                or call {business.phone}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
