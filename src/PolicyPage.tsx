import { Link } from 'react-router'
import { Masthead } from './components/Study'
import { contact, enquiry } from './content/contact'
import { policies, type Policy } from './content/policies'

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <>
      <Masthead title={policy.title} />
      <div className="wrap pad policy-layout">
        <article>
          {policy.sections.map(([heading, body]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
          {policy.path === '/privacy-policy/' && (
            <a href="https://inforegulator.org.za/contact-us/">Contact the Information Regulator</a>
          )}
          <section>
            <h2>Contact Olrich Academy</h2>
            <p>
              {contact.street}, {contact.town}, South Africa
            </p>
            <a href={'mailto:' + contact.email}>{contact.email}</a>
            <br />
            <a href={enquiry()}>WhatsApp {contact.whatsapp}</a>
          </section>
        </article>
        <aside className="policy-nav bg-mist" aria-label="Other website information">
          <h2>Website information</h2>
          {policies
            .filter((item) => item.path !== policy.path)
            .map((item) => (
              <Link key={item.path} to={item.path}>
                {item.title}
              </Link>
            ))}
        </aside>
      </div>
    </>
  )
}
