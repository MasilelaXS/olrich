import { ParticleField } from './ParticleField'
import { Reveal } from './Reveal'
import { Link, Form } from 'react-router'
import { useState, type ReactNode } from 'react'
import { programmes, routes, schools, schoolKeys, type Programme } from '../content/programmes'
import { duration, pathFor, photo, schoolPath, schoolInfo, routeText } from '../content/site'
import { Icon } from './Icon'

export function Masthead({
  title,
  accent,
  children,
  image,
  back,
}: {
  title: string
  accent?: string
  children?: ReactNode
  image?: string
  back?: string
}) {
  return (
    <section className="mast" aria-labelledby="page-heading">
      <img
        className="mast-photo"
        src={photo(image ?? 'classroom-1200')}
        alt=""
        fetchPriority="high"
      />
      <ParticleField />
      <div className="wrap">
        <Link className="home-link" to={back || '/'}>
          <Icon name="arrow" />
          {back ? 'All programmes' : 'Home'}
        </Link>
        <h1 id="page-heading">
          {title}
          {accent && <> {accent}</>}
        </h1>
        {children}
      </div>
    </section>
  )
}

export function QuickSearch() {
  return (
    <section id="programmes" className="finder bg-mist">
      <Form role="search" action="/programmes/" className="wrap">
        <h2>
          Find a <span className="text-crimson">programme</span>
        </h2>
        <div className="search-field relative text-graphite">
          <Icon name="search" />
          <input
            type="search"
            aria-label="Search programmes by name, skill or ID"
            name="q"
            id="search-programmes"
            placeholder="Search by name, skill or ID"
          />
        </div>
        <select name="type" aria-label="Programme type">
          <option value="">All types</option>
          {Object.entries(routes).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <button className="cta">
          Search <Icon name="arrow" />
        </button>
      </Form>
    </section>
  )
}

export function Schools() {
  return (
    <section className="wrap pad">
      <div className="section-head">
        <div>
          <div className="eyebrow mb-3">Study at Olrich</div>
          <h2 className="display">
            Our <span>schools</span>
          </h2>
        </div>
        <Link className="secondary" to="/programmes/">
          View all programmes <Icon name="arrow" />
        </Link>
      </div>
      <div className="school-grid grid grid-cols-1 gap-6 tablet:grid-cols-2 tablet:gap-panel">
        {schoolKeys.map((s) => (
          <Link
            key={s}
            to={schoolPath(s)}
            className="school relative isolate flex items-end justify-between overflow-hidden text-white"
          >
            <img alt="" src={photo(schoolInfo[s].image)} loading="lazy" />
            <div>
              <small>School of</small>
              <h3>{schools[s]}</h3>
            </div>
            <span>
              <Icon name="arrow" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function ProgrammeCard({ p, children }: { p: Programme; children?: ReactNode }) {
  return (
    <article className="card flex flex-col bg-white">
      <Link className="flex-1 wide-phone:flex wide-phone:flex-col" to={pathFor(p)}>
        <div className="thumb wide-phone:aspect-[1.76] overflow-hidden">
          <img
            className="block size-full object-cover object-[50%_35%]"
            loading="lazy"
            src={photo(p.image)}
            alt=""
          />
        </div>
        <div className="card-body flex flex-1 flex-col items-start text-graphite">
          <small>{routes[p.type]}</small>
          <h3>{p.name}</h3>
          {p.type !== 'certifications' && (
            <div className="meta">
              <span>
                <Icon name="cap" />
                NQF {p.level}
              </span>
              <span>
                <Icon name="time" />
                Min. {duration(p)}
              </span>
            </div>
          )}
          <span className="more">
            View programme <Icon name="arrow" />
          </span>
        </div>
      </Link>
      {children}
    </article>
  )
}

const shortNames = {
  qualifications: 'Qualifications',
  skills: 'Skills',
  certifications: 'Certifications',
}

export function Highlights() {
  const [type, setType] = useState<Programme['type']>('qualifications')
  const selection = programmes.filter(
    (p) =>
      p.type === type &&
      [
        'computer-technician',
        'data-science-practitioner',
        'project-manager',
        'new-venture-creation',
        'python-programmer',
        'basic-end-user-computing',
        'icdl',
        'comptia',
      ].includes(p.slug),
  )
  return (
    <section className="bg-mist">
      <div className="wrap pad">
        <h2 className="display">
          Explore <span>study options</span>
        </h2>
        <div className="options">
          {(Object.keys(routes) as Programme['type'][]).map((t) => (
            <button
              key={t}
              aria-label={routes[t]}
              aria-pressed={t === type}
              onClick={() => setType(t)}
            >
              <span className="hidden tablet:inline">{routes[t]}</span>
              <span className="tablet:hidden">{shortNames[t]}</span>
            </button>
          ))}
        </div>
        <Reveal value={type}>
          <p>{routeText[type]}</p>
          <div className="cards">
            {selection.map((p) => (
              <ProgrammeCard key={p.slug} p={p} />
            ))}
          </div>
        </Reveal>
        <Link className="secondary" to={'/programmes/?type=' + type}>
          View all {routes[type].toLowerCase()} <Icon name="arrow" />
        </Link>
      </div>
    </section>
  )
}
