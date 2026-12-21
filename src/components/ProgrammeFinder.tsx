import { useQuery } from '../useQuery'
import { useEffect, useRef, useState } from 'react'
import {
  programmes,
  schools,
  schoolKeys,
  routes,
  findProgrammes,
  type Programme,
  type School,
} from '../content/programmes'
import { duration, pathFor } from '../content/site'
import { ProgrammeCard } from './Study'
import { Icon } from './Icon'

function availableLevels(school: string, type: string) {
  return [
    ...new Set(
      programmes.flatMap((p) =>
        p.type === 'certifications' || (school && p.school !== school) || (type && p.type !== type)
          ? []
          : [p.level],
      ),
    ),
  ].sort()
}
const levels = availableLevels('', '')
const defaults = { q: '', school: '', type: '', level: '' }
function readFilters(params: URLSearchParams) {
  const valid = (key: string, options: string[]) => {
    const v = params.get(key)
    return v && options.includes(v) ? v : ''
  }
  return {
    q: params.get('q') || '',
    school: valid('school', schoolKeys),
    type: valid('type', Object.keys(routes)),
    level: valid('level', levels.map(String)),
  }
}

function Comparison({ selected, clear }: { selected: Programme[]; clear: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const rows: [string, (p: Programme) => string][] = [
    ['Programme type', (p) => routes[p.type]],
    ['NQF level', (p) => (p.type === 'certifications' ? 'Not listed' : String(p.level))],
    ['Minimum duration', duration],
    ['Credits', (p) => (p.type === 'certifications' ? 'Not listed' : String(p.credits))],
    ['Entry requirements', (p) => (p.type === 'certifications' ? 'Ask admissions' : p.entry)],
    ['What you’ll learn', (p) => p.description],
    ['Possible careers', (p) => p.careers || 'Ask admissions'],
  ]
  return (
    <div className="comparison">
      <span role="status">{selected.length} of 3 selected</span>
      <button onClick={clear}>Clear</button>
      <button
        className="cta"
        disabled={selected.length < 2}
        onClick={() => ref.current?.showModal()}
      >
        <Icon name="compare" /> Compare
      </button>
      <dialog ref={ref} aria-labelledby="comparison-heading">
        <div className="row">
          <h2 className="display" id="comparison-heading">
            Compare <span>programmes</span>
          </h2>
          <button
            aria-label="Close comparison"
            className="icon"
            onClick={() => ref.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div
          className="table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Programme comparison table"
        >
          <table>
            <thead>
              <tr>
                <th scope="col">Programme</th>
                {selected.map((p) => (
                  <th scope="col" key={p.slug}>
                    <a href={pathFor(p)}>
                      {p.name} <Icon name="up" />
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, get]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {selected.map((p) => (
                    <td key={p.slug}>{get(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="compact-comparison">
            {rows.map(([label, get]) => (
              <section key={label}>
                <h3>{label}</h3>
                {selected.map((p) => (
                  <div key={p.slug}>
                    <a href={pathFor(p)}>
                      {p.name} <Icon name="up" />
                    </a>
                    <p>{get(p)}</p>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  )
}
export function ProgrammeFinder({ school }: { school?: School }) {
  const params = useQuery()
  const filters = readFilters(params)
  const activeSchool = school || filters.school
  const options = availableLevels(activeSchool, filters.type)
  const [selected, setSelected] = useState<Programme[]>([])
  useEffect(() => {
    if (location.hash === '#search-programmes')
      document.getElementById('search-programmes')?.focus()
  }, [])
  function change(next: typeof filters) {
    if (!availableLevels(school || next.school, next.type).includes(Number(next.level)))
      next = { ...next, level: '' }
    const url = new URL(location.href)
    for (const [key, value] of Object.entries(next)) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    history.replaceState(null, '', url)
    window.dispatchEvent(new Event('filterschange'))
  }
  const matches = findProgrammes(filters.q, activeSchool).filter(
    (p) =>
      (!filters.type || p.type === filters.type) &&
      (!filters.level || (p.type !== 'certifications' && String(p.level) === filters.level)),
  )
  function toggle(p: Programme) {
    setSelected((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]))
  }
  return (
    <section className="wrap catalogue" id="programmes" aria-label="Programme finder">
      <div className="controls" role="search">
        <label>
          Search programmes
          <div className="search-field">
            <Icon name="search" />
            <input
              type="search"
              id="search-programmes"
              value={filters.q}
              onChange={(e) => change({ ...filters, q: e.target.value })}
              placeholder="Name, skill or ID"
            />
          </div>
        </label>
        {!school && (
          <label>
            School
            <select
              value={filters.school}
              onChange={(e) => change({ ...filters, school: e.target.value })}
            >
              <option value="">All schools</option>
              {schoolKeys.map((s) => (
                <option value={s} key={s}>
                  {schools[s]}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          Programme type
          <select
            value={filters.type}
            onChange={(e) => change({ ...filters, type: e.target.value })}
          >
            <option value="">All types</option>
            {Object.entries(routes).map(([key, label]) => (
              <option
                key={key}
                value={key}
                disabled={
                  !!school && !programmes.some((p) => p.school === school && p.type === key)
                }
              >
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          NQF level
          <select
            value={filters.level}
            disabled={!options.length}
            onChange={(e) => change({ ...filters, level: e.target.value })}
          >
            <option value="">All levels</option>
            {options.map((n) => (
              <option value={n} key={n}>
                Level {n}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="filter-summary">
        <h2 aria-live="polite">
          {matches.length} programme{matches.length === 1 ? '' : 's'}
        </h2>
        <button onClick={() => change(defaults)}>Reset filters</button>
      </div>
      {matches.length === 0 ? (
        <div className="empty">
          <h2>No programmes match these filters</h2>
          <p>
            Try another keyword or clear the filters to see all programmes
            {school ? ' in this school' : ''}.
          </p>
          <a className="secondary" href="/contact/#enquire">
            Ask for guidance <Icon name="arrow" />
          </a>
        </div>
      ) : (
        <div className="cards">
          {matches.map((p) => (
            <ProgrammeCard p={p} key={p.slug}>
              <label className="compare-choice">
                <input
                  type="checkbox"
                  checked={selected.includes(p)}
                  disabled={selected.length === 3 && !selected.includes(p)}
                  onChange={() => toggle(p)}
                  aria-label={'Compare ' + p.name}
                />
                Compare
              </label>
            </ProgrammeCard>
          ))}
        </div>
      )}
      {selected.length > 0 && <Comparison selected={selected} clear={() => setSelected([])} />}
    </section>
  )
}
