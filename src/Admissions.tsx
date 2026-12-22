import { Link } from 'react-router'
import { useQuery } from './useQuery'
import { useState } from 'react'
import { Icon } from './components/Icon'
import { Masthead } from './components/Study'
import { programmes, routes } from './content/programmes'
import { contact, directions, email, enquiry, message } from './content/contact'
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
        <div className="eyebrow mb-3">Quick answers</div>
        <h2 className="display">
          Frequently asked <span>questions</span>
        </h2>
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
      <Masthead title="Frequently asked" accent="questions" image="basic">
        <p>
          Find help choosing a programme, understanding NQF levels and planning your application.
        </p>
      </Masthead>
      <div className="wrap pad">
        {faq.map((group) => (
          <section
            id={group === faq[1] ? 'entry' : undefined}
            className="split faq-group"
            key={group.category}
          >
            <h2 className="display">{group.category}</h2>
            <Questions entries={group.entries} />
          </section>
        ))}
      </div>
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
    'Check your entry requirements',
    'Compare your highest qualification and subjects with the entry requirements on the programme page.',
    'Understand NQF levels',
    '/faq/#entry',
  ],
  [
    'Contact admissions',
    'Select a programme and ask about fees, intake dates, supporting documents and how to apply.',
    'Start an enquiry',
    '/contact/#enquire',
  ],
]
export function Steps() {
  return (
    <section className="wrap pad">
      <div className="eyebrow mb-3">Admissions</div>
      <h2 className="display">
        How to <span>apply</span>
      </h2>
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
      <Masthead title="Admissions" image="classroom-1200">
        <p>
          Tell us what you want to study and what you’ve studied before. We can help you find a
          starting point.
        </p>
        <div className="actions">
          <Link className="cta" to="/contact/#enquire">
            Ask admissions <Icon name="arrow" />
          </Link>
        </div>
      </Masthead>
      <Steps />
      <section className="bg-mist">
        <div className="wrap pad split checklist">
          <h2 className="display">
            Before you <span>enquire</span>
          </h2>
          <div>
            <p>
              Have your highest qualification and subject results handy. You can ask for guidance
              even if you haven’t decided on a programme.
            </p>
            <ul>
              {[
                'What documents do I need to apply?',
                'When does the next intake start?',
                'Where are classes held and what is the timetable?',
                'Do the fees include learning materials and exams?',
              ].map((q) => (
                <li key={q}>
                  <Icon name="check" />
                  {q}
                </li>
              ))}
            </ul>
            <p>
              An enquiry starts a conversation. Admissions will explain the steps for submitting
              your application.
            </p>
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
    topic ?? (params.get('topic') === 'prospectus' ? topics[topics.length - 1] : topics[0])
  const course = programmes.find((p) => p.slug === (picked ?? params.get('programme')))
  const slug = course?.slug ?? ''
  return (
    <>
      <Masthead title="Contact" accent="Olrich Academy" image="projects">
        <p>Ask about a programme, request a prospectus or get help choosing what to study.</p>
      </Masthead>
      <div className="wrap pad contact-grid">
        <section id="enquire" className="enquiry">
          <h2 className="display">
            Start an <span>enquiry</span>
          </h2>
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
              {topics.map((q) => (
                <option key={q}>{q}</option>
              ))}
            </select>
          </label>
          <div className="message mt-[26px] bg-mist p-[18px] tablet:p-6" aria-live="polite">
            <strong>Your message</strong>
            <p>{message(course?.name, question)}</p>
          </div>
          <div className="actions">
            <a className="cta" href={enquiry(course?.name, question)}>
              <Icon name="chat" />
              WhatsApp <Icon name="up" />
            </a>
            <a className="secondary" href={email(course?.name, question)}>
              <Icon name="mail" />
              Email admissions <Icon name="up" />
            </a>
          </div>
          <small>
            Review and send the draft in your chosen app. This enquiry won’t register you for a
            programme.
          </small>
        </section>
        <section id="visit" className="visit-card bg-mist">
          <h2 className="display">
            Get in <span>touch</span>
          </h2>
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
    </>
  )
}
