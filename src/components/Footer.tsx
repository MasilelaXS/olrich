import { ParticleField } from './ParticleField'
import { Link } from 'react-router'
import { contact, directions, enquiry } from '../content/contact'
import { Brand } from './Header'
import { Icon } from './Icon'
import { contactPath } from '../content/site'
import type { Programme } from '../content/programmes'

export function Footer({ showEnquiry, course }: { showEnquiry: boolean; course?: Programme }) {
  return (
    <>
      {showEnquiry && (
        <section
          className="admissions bg-crimson text-white"
          id="admissions"
          aria-labelledby="speak"
        >
          <ParticleField />
          <div className="wrap row">
            <div>
              <h2 id="speak">Speak to admissions</h2>
              <p>
                Have a question about entry requirements, fees or the next intake? Ask us on
                WhatsApp or by email.
              </p>
            </div>
            <Link className="cta" to={course ? contactPath(course) : '/contact/#enquire'}>
              Start an enquiry <Icon name="arrow" />
            </Link>
          </div>
        </section>
      )}
      <footer className="wrap" id="contact">
        <Brand />
        <div>
          <h2>Study with us</h2>
          <Link to="/programmes/">All programmes</Link>
          <Link to="/admissions/">Admissions</Link>
          <Link to="/contact/?topic=prospectus#enquire">Request prospectus</Link>
        </div>
        <div>
          <h2>Olrich Academy</h2>
          <Link to="/about/">About us</Link>
          <Link to="/about/#recognition">Recognition</Link>
          <Link to="/faq/">FAQs</Link>
        </div>
        <div>
          <h2>Contact us</h2>
          <a href={enquiry()}>WhatsApp {contact.whatsapp}</a>
          <a href={'mailto:' + contact.email}>{contact.email}</a>
          <a href={directions}>
            {contact.street}
            <br />
            {contact.town} <Icon name="up" />
          </a>
        </div>
        <div className="baseline w-full mt-4 pt-6 justify-between">
          © Olrich Academy
          <a className="back" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  )
}
