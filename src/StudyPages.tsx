import { Link } from 'react-router'
import { programmes, schools, routes, type Programme, type School } from './content/programmes'
import { duration, schoolInfo, schoolPath, contactPath } from './content/site'
import { enquiry, email } from './content/contact'
import { Masthead, ProgrammeCard } from './components/Study'
import { ProgrammeFinder } from './components/ProgrammeFinder'
import { Icon } from './components/Icon'

export function Catalogue({ school }: { school?: School }) {
  return (
    <>
      {school ? (
        <Masthead
          title="School of"
          accent={schools[school]}
          back="/programmes/"
          image={schoolInfo[school].image}
        >
          <p>{schoolInfo[school].intro}</p>
        </Masthead>
      ) : (
        <Masthead title="Explore" accent="programmes" image="advanced">
          <p>
            Find a programme by name, skill or ID. Select two or three to compare entry
            requirements, study time and career options.
          </p>
        </Masthead>
      )}
      <ProgrammeFinder school={school} />
    </>
  )
}

export function Course({ course: p }: { course: Programme }) {
  const others = programmes.filter((x) => x.school === p.school && x.slug !== p.slug)
  const related = [
    ...others.filter((x) => x.type === p.type),
    ...others.filter((x) => x.type !== p.type),
  ].slice(0, 3)
  return (
    <>
      <Masthead title={p.name} image={p.image} back="/programmes/">
        <div className="eyebrow mb-3">{routes[p.type]}</div>
        <Link to={schoolPath(p.school)} className="secondary">
          School of {schools[p.school]} <Icon name="arrow" />
        </Link>
        <div className="actions">
          <Link className="cta" to={contactPath(p)}>
            Enquire now <Icon name="arrow" />
          </Link>
        </div>
      </Masthead>
      <section className="wrap pad overview">
        <div>
          <h2 className="display">
            What you’ll <span>learn</span>
          </h2>
          <p>{p.description}</p>
          {p.careers && (
            <>
              <h3>Possible career paths</h3>
              <p>{p.careers}</p>
            </>
          )}
          {p.type !== 'certifications' && (
            <>
              <h3>Entry requirements</h3>
              <p>{p.entry}</p>
            </>
          )}
          <Link to="/admissions/" className="secondary">
            How to apply <Icon name="arrow" />
          </Link>
        </div>
        <aside className="facts bg-mist">
          <h2>{p.type === 'certifications' ? 'Certification enquiries' : 'Programme details'}</h2>
          {p.type === 'certifications' ? (
            <p>
              Contact admissions to discuss your goals, available options, costs and exam
              arrangements.
            </p>
          ) : (
            <dl>
              {[
                [p.type === 'skills' ? 'Skills programme ID' : 'SAQA ID', p.id],
                ['NQF level', p.level],
                ['Minimum duration', duration(p)],
                ['Credits', p.credits],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <a className="secondary" href={enquiry(p.name)}>
            <Icon name="chat" />
            Enquire via WhatsApp
          </a>
          <a className="secondary" href={email(p.name)}>
            <Icon name="mail" />
            Email admissions
          </a>
        </aside>
      </section>
      <section className="bg-mist">
        <div className="wrap pad">
          <div className="section-head">
            <h2 className="display">
              More from <span>this school</span>
            </h2>
            <Link to="/programmes/" className="secondary">
              All programmes <Icon name="arrow" />
            </Link>
          </div>
          <div className="cards">
            {related.map((x) => (
              <ProgrammeCard key={x.slug} p={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
