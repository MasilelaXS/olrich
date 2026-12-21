import { useState } from 'react'
import { enquiry } from '../content/contact'
import { findProgrammes, routes, schoolKeys, schools, type Programme } from '../content/programmes'
import { Icon } from './Icon'

function Course({ course: p }: { course: Programme }) {
  return (
    <details className="course">
      <summary>
        <span>{p.name}</span>
        {p.type !== 'certifications' && <small>NQF {p.level}</small>}
        <Icon name="down" />
      </summary>
      <div className="description">
        <p>{p.description}</p>
        {p.type !== 'certifications' && (
          <dl>
            <dt>{p.type === 'skills' ? 'Programme ID' : 'SAQA ID'}</dt>
            <dd>{p.id}</dd>
            <dt>Level</dt>
            <dd>
              NQF Level {p.level} · {p.credits} credits
            </dd>
            <dt>Minimum duration</dt>
            <dd>
              {p.months} {p.months === 1 ? 'month' : 'months'}
            </dd>
            <dt>Entry</dt>
            <dd>{p.entry}</dd>
          </dl>
        )}
        {p.careers && (
          <p>
            <strong>Career opportunities</strong>
            <br />
            {p.careers}
          </p>
        )}
        <a
          className="secondary"
          href={enquiry(p.name)}
          aria-label={'Enquire on WhatsApp about ' + p.name}
        >
          Enquire on WhatsApp <Icon name="up" />
        </a>
      </div>
    </details>
  )
}
export function ProgrammeFinder() {
  const [school, setSchool] = useState('')
  const [query, setQuery] = useState('')
  const courses = findProgrammes(query, school)
  const filtered = Boolean(query.trim() || school)
  function reset(key = '') {
    setSchool(key)
    setQuery('')
  }
  return (
    <>
      <section className="schools" aria-labelledby="schools">
        <h2 id="schools">Our schools</h2>
        {schoolKeys.map((key) => (
          <a key={key} href="#programmes" onClick={() => reset(key)}>
            <span>{schools[key]}</span>
            <Icon name="arrow" />
          </a>
        ))}
      </section>
      <section id="programmes" className="wrap split pad" aria-labelledby="find">
        <div className="filters">
          <h2 id="find" className="display">
            Find a <span>programme</span>
          </h2>
          <div className="controls">
            <label htmlFor="search-programmes">Search programmes</label>
            <div className="search-field">
              <Icon name="search" />
              <input
                id="search-programmes"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try Python"
              />
            </div>
            <label htmlFor="school">School</label>
            <select id="school" value={school} onChange={(e) => setSchool(e.target.value)}>
              <option value="">All schools</option>
              {schoolKeys.map((key) => (
                <option key={key} value={key}>
                  {schools[key]}
                </option>
              ))}
            </select>
            <div className="filter-summary">
              <span role="status">
                {courses.length} {courses.length === 1 ? 'programme' : 'programmes'}
              </span>
              {filtered && <button onClick={() => reset()}>Clear filters</button>}
            </div>
          </div>
        </div>
        <div className="results">
          {Object.entries(routes).map(([type, title]) => {
            const group = courses.filter((p) => p.type === type)
            if (!group.length) return null
            return (
              <details
                className="group"
                key={[type, school, query].join('/')}
                open={filtered || undefined}
              >
                <summary>
                  <span>
                    {title}
                    <small>
                      {group.length} {group.length === 1 ? 'programme' : 'programmes'}
                    </small>
                  </span>
                  <Icon name="down" />
                </summary>
                {group.map((course) => (
                  <Course key={course.name} course={course} />
                ))}
              </details>
            )
          })}
          {!courses.length && (
            <p className="empty">
              No programmes match these filters. Try a different keyword or choose another school.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
