import { Link } from 'react-router'
import { useQuery } from './useQuery'
import { useState } from 'react'
import { Icon } from './components/Icon'
import { Masthead } from './components/Study'
import { programmes, routes } from './content/programmes'
import { contact, directions, email, enquiry, message } from './content/contact'
import { banners } from './content/site'
import { faq, topics } from './content/faq'

function Questions({ entries }: { entries: string[][] }) {
  return (
    <div>
      {entries.map(([question, answer]) => (
        <details className="value" key={question}>
          <summary>
            {question}
            <Icon name="down" />
          </summary>
          <div className="description pb-6">
            <p>{answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
export function FaqPreview() {
  return (
    <section className="wrap pad split faq-preview">
      <div>
        <h2 className="display">Frequently asked questions</h2>
        <Link to="/faq/" className="secondary">
          View all FAQs <Icon name="arrow" />
        </Link>
      </div>
      <Questions entries={[faq[0].entries[1], faq[1].entries[0], ...faq[2].entries.slice(0, 2)]} />
    </section>
  )
}
export function Faq() {
  return (
    <>
      <Masthead title="Frequently asked" accent="questions" image={banners.faq} />
      {faq.map((group, index) => (
        <section
          id={group === faq[1] ? 'entry' : undefined}
          className={index % 2 === 1 ? 'faq-band bg-mist' : 'faq-band'}
          key={group.category}
        >
          <div className="wrap pad split">
            <h2 className="display">{group.category}</h2>
            <Questions entries={group.entries} />
          </div>
        </section>
      ))}
    </>
  )
}

const steps = [
  [
    'Choose a programme',
    'Search by subject or career. Compare the skills you’ll develop and the minimum study time.',
    'Browse programmes',
    '/programmes/',
  ],
  [
    'Check the entry requirements',
    'Open the programme page to check the NQF level and subjects you need.',
    'Understand NQF levels',
    '/faq/#entry',
  ],
  [
    'Contact admissions',
    'Ask for the next intake date, the documents you need and how to submit your application.',
    'Enquire about applying',
    '/contact/#enquire',
  ],
]
export function Steps() {
  return (
    <section className="wrap pad">
      <h2 className="display">How to apply</h2>
      <ol className="steps grid grid-cols-1 gap-panel desktop:grid-cols-3 list-none p-0 mt-[30px] mx-0 mb-0">
        {steps.map(([heading, text, link, url], i) => (
          <li className="flex flex-col items-start" key={heading}>
            <span aria-hidden="true">0{i + 1}</span>
            <h3>{heading}</h3>
            <p>{text}</p>
            <Link className="secondary" to={url}>
              {link} <Icon name="arrow" />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
export function Admissions() {
  return (
    <>
      <Masthead title="Admissions" image={banners.admissions}>
        <p>Have your latest results handy so you can check which programmes you qualify for.</p>
      </Masthead>
      <Steps />
      <section className="section-inverse bg-graphite">
        <div className="wrap pad split enquiry-topics">
          <div>
            <h2 className="display">Ask admissions</h2>
            <p>Choose a topic to prepare a WhatsApp message or email.</p>
          </div>
          <div>
            {topics.map(({ id, label }) => (
              <Link key={id} className="secondary" to={`/contact/?topic=${id}#enquire`}>
                {label} <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqPreview />
    </>
  )
}
export function Contact() {
  const [params] = useQuery()
  const [picked, setSlug] = useState<string>()
  const [topic, setQuestion] = useState<string>()
  const question =
    topic ?? topics.find(({ id }) => id === params.get('topic'))?.question ?? topics[0].question
  const course = programmes.find((p) => p.slug === (picked ?? params.get('programme')))
  const slug = course?.slug ?? ''
  return (
    <>
      <Masthead title="Contact" accent="Olrich Academy" image={banners.contact} />
      <div className="bg-mist">
        <div className="wrap pad contact-grid">
          <section id="enquire" className="enquiry">
            <h2 className="display">Start an enquiry</h2>
            <label>
              Programme
              <select value={slug} onChange={(e) => setSlug(e.target.value)}>
                <option value="">I’m still deciding</option>
                {Object.entries(routes).map(([type, label]) => (
                  <optgroup key={type} label={label}>
                    {programmes
                      .filter((p) => p.type === type)
                      .map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label>
              What would you like to ask?
              <select value={question} onChange={(e) => setQuestion(e.target.value)}>
                {topics.map(({ label, question }) => (
                  <option key={label} value={question}>{label}</option>
                ))}
              </select>
            </label>
            <div className="message mt-[26px] bg-white p-[18px] tablet:p-6" aria-live="polite">
              <strong>Your message</strong>
              <p>{message(course?.name, question)}</p>
            </div>
            <div className="actions">
              <a className="cta" href={enquiry(course?.name, question)}>
                <Icon name="chat" />
                WhatsApp
              </a>
              <a className="secondary" href={email(course?.name, question)}>
                <Icon name="mail" />
                Email admissions
              </a>
            </div>
            <small>
              You can edit your message before sending it. An enquiry does not register you for a programme.
            </small>
          </section>
          <section id="visit" className="visit-card bg-white">
            <h2 className="display">Contact details</h2>
            <h3>
              <Icon name="chat" />
              WhatsApp
            </h3>
            <a href={enquiry()}>{contact.whatsapp}</a>
            <h3>
              <Icon name="mail" />
              Email
            </h3>
            <a href={'mailto:' + contact.email}>{contact.email}</a>
            <h3>
              <Icon name="pin" />
              Visit us
            </h3>
            <address>
              {contact.street}
              <br />
              {contact.town}
              <br />
              Limpopo, South Africa
            </address>
            <a href={directions} className="secondary">
              Open in Google Maps <Icon name="up" />
            </a>
          </section>
        </div>
      </div>
    </>
  )
}
