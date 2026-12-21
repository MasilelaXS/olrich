import { contact, directions, enquiry } from '../content/contact'
import { Brand } from './Header'
import { Icon } from './Icon'
import { contactPath } from '../content/site'
import type { Programme } from '../content/programmes'

export function Footer({ showEnquiry, course }: { showEnquiry: boolean; course?: Programme }) {
  return (
    <>
      {showEnquiry && (
        <section className="admissions" id="admissions" aria-labelledby="speak">
          <div className="wrap row">
            <div>
              <h2 id="speak">Speak to admissions</h2>
              <p>
                Have a question about entry requirements, fees or the next intake? Ask us on
                WhatsApp or by email.
              </p>
            </div>
            <a className="cta" href={course ? contactPath(course) : '/contact/#enquire'}>
              Start an enquiry <Icon name="arrow" />
            </a>
          </div>
        </section>
      )}
      <footer className="wrap" id="contact">
        <Brand />
        <div>
          <h2>Study with us</h2>
          <a href="/programmes/">All programmes</a>
          <a href="/admissions/">Admissions</a>
          <a href="/contact/?topic=prospectus#enquire">Request prospectus</a>
        </div>
        <div>
          <h2>Olrich Academy</h2>
          <a href="/about/">About us</a>
          <a href="/about/#recognition">Recognition</a>
          <a href="/faq/">FAQs</a>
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
        <div className="baseline">
          © Olrich Academy
          <a className="back" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  )
}
