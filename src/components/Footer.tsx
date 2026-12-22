import { policies } from '../content/policies'
import { Link } from 'react-router'
import { contact, directions, enquiry } from '../content/contact'
import { Brand } from './Header'
import { Icon } from './Icon'

export function Footer({ showEnquiry }: { showEnquiry: boolean }) {
  return (
    <>
      {showEnquiry && (
        <section
          className="admissions bg-crimson text-white"
          id="admissions"
          aria-labelledby="speak"
        >
          <div className="wrap row">
            <div>
              <h2 id="speak">Speak to admissions</h2>
              <p>
                Ask about fees, entry requirements or the next intake.
              </p>
            </div>
            <Link className="cta" to="/contact/#enquire">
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
          <span>© Olrich Academy</span>
          <div className="policy-links">
            {policies.map(({ path, title }) => <Link key={path} to={path}>{title}</Link>)}
          </div>
          <a className="back" href="#top">
            Back to top <Icon name="top" />
          </a>
        </div>
      </footer>
    </>
  )
}
