import { contact, enquiry } from '../content/contact'
import { Icon } from './Icon'

export function Footer() {
  return (
    <>
      <section className="admissions" id="admissions" aria-labelledby="speak">
        <div className="wrap row">
          <div>
            <h2 id="speak">Speak to admissions</h2>
            <p>
              Tell us what you’d like to study and your highest qualification. Ask about entry
              requirements, fees and the next intake.
            </p>
          </div>
          <a className="cta" href={enquiry()}>
            Enquire on WhatsApp <Icon name="up" />
          </a>
        </div>
      </section>
      <footer className="wrap" id="contact">
        <a className="brand" href="/">
          <img
            src="/assets/brand/olrich-logo.png"
            width="960"
            height="293"
            alt="Olrich Academy home"
          />
        </a>
        <div>
          <h2>Contact us</h2>
          <a href={enquiry()}>WhatsApp {contact.whatsapp}</a>
          <a href={'mailto:' + contact.email}>{contact.email}</a>
        </div>
        <div>
          <h2>Visit us</h2>
          <address>
            {contact.street}
            <br />
            {contact.town}
          </address>
        </div>
        <a className="back" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  )
}
