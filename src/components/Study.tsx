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
    <div className={'mast' + (image ? ' illustrated' : '')}>
      <div className="wrap">
        <div>
          <a className="home-link" href={back || '/'}>
            <Icon name="arrow" />
            {back ? 'All programmes' : 'Home'}
          </a>
          <h1>
            {title} <span>{accent}</span>
          </h1>
          {children}
        </div>
        {image && <img alt="" fetchPriority="high" src={photo(image)} />}
      </div>
    </div>
  )
}

export function QuickSearch() {
  return (
    <section id="programmes" className="finder">
      <form role="search" action="/programmes/" className="wrap">
        <h2>Find a programme</h2>
        <div className="search-field">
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
          <option value="">All programme types</option>
          {Object.entries(routes).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <button className="cta">
          Search <Icon name="arrow" />
        </button>
      </form>
    </section>
  )
}

export function Schools() {
  return (
    <section className="wrap pad">
      <div className="section-head">
        <div>
          <div className="eyebrow">Study at Olrich</div>
          <h2 className="display">
            Our <span>schools</span>
          </h2>
        </div>
        <a className="secondary" href="/programmes/">
          View all programmes <Icon name="arrow" />
        </a>
      </div>
      <div className="school-grid">
        {schoolKeys.map((s) => (
          <a key={s} href={schoolPath(s)} className="school">
            <img alt="" src={photo(schoolInfo[s].image)} loading="lazy" />
            <div>
              <small>School of</small>
              <h3>{schools[s]}</h3>
            </div>
            <span>
              <Icon name="arrow" />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function ProgrammeCard({ p, children }: { p: Programme; children?: ReactNode }) {
  return (
    <article className="card">
      <a href={pathFor(p)}>
        <div className="thumb">
          <img loading="lazy" src={photo(p.image)} alt="" />
        </div>
        <div className="card-body">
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
      </a>
      {children}
    </article>
  )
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
    <section className="mist">
      <div className="wrap pad">
        <h2 className="display">
          Explore <span>study options</span>
        </h2>
        <div className="options">
          {(Object.keys(routes) as Programme['type'][]).map((t) => (
            <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>
              {routes[t]}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p>{routeText[type]}</p>
          <div className="cards">
            {selection.map((p) => (
              <ProgrammeCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
        <a className="secondary" href={'/programmes/?type=' + type}>
          View all {routes[type].toLowerCase()} <Icon name="arrow" />
        </a>
      </div>
    </section>
  )
}
