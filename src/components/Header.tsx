import { Link } from 'react-router'
import { useQuery } from '../useQuery'
import { useEffect, useRef, useState } from 'react'
import { contact, enquiry } from '../content/contact'
import { levels, schools, schoolKeys, routes } from '../content/programmes'
import { contactPath, schoolPath, type Page } from '../content/site'
import { Icon } from './Icon'

export function Brand() {
  return (
    <Link className="brand block shrink-0" to="/" aria-label="Olrich Academy home">
      <img
        className="block h-auto w-full"
        src="/assets/brand/olrich-logo.png"
        width="960"
        height="293"
        alt="Olrich Academy — Touch of Technology in Education"
      />
    </Link>
  )
}
export function Header({ page }: { page: Page }) {
  const [query] = useQuery()
  const [open, setOpen] = useState(false)
  const [study, setStudy] = useState(false)
  const [hovered, setHovered] = useState(false)
  useEffect(() => {
    if (!hovered) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setHovered(false)
    }
    window.addEventListener('keydown', dismiss)
    return () => window.removeEventListener('keydown', dismiss)
  }, [hovered])
  const toggle = useRef<HTMLButtonElement>(null)
  const dropdown = useRef<HTMLButtonElement>(null)
  const close = () => {
    setStudy(false)
    setHovered(false)
    setOpen(false)
  }
  const link = (url: string, label: string) => (
    <Link to={url} aria-current={url === page.path ? 'page' : undefined}>
      {label}
    </Link>
  )
  const search = (
    <Link
      className="icon size-[46px] justify-center"
      to="/programmes/#search-programmes"
      aria-label="Search programmes"
    >
      <Icon name="search" />
    </Link>
  )
  const mobileTabs = [
    { name: 'Home', icon: 'home', url: '/', active: page.kind === 'home' },
    {
      name: 'Study',
      icon: 'study',
      url: '/programmes/',
      active: ['school', 'course', 'programmes'].includes(page.kind),
    },
    {
      name: 'Admissions',
      icon: 'admissions',
      url: '/admissions/',
      active: page.kind === 'admissions',
    },
    { name: 'Contact', icon: 'contact', url: '/contact/', active: page.kind === 'contact' },
  ] as const
  const action = (
    <Link
      className="cta"
      to={
        page.kind === 'course'
          ? contactPath(page.course)
          : page.kind === 'contact'
            ? { search: query.toString(), hash: '#enquire' }
            : '/contact/#enquire'
      }
    >
      Enquire now <Icon name="up" />
    </Link>
  )
  return (
    <>
      <header
        className="sticky top-0 z-4 bg-white"
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          if (study || hovered) {
            setHovered(false)
            setStudy(false)
            dropdown.current?.focus()
          } else if (open) {
            close()
            toggle.current?.focus()
          }
        }}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close()
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close()
        }}
      >
        <div className="bar">
          <Brand />
          <div className="mobile-tools">
            {search}
            <button
              type="button"
              ref={toggle}
              className="icon menu size-[46px] justify-center"
              onClick={() => {
                setOpen(!open)
                setStudy(false)
              }}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="navigation"
            >
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
          <nav aria-label="Main" id="navigation" className={open ? 'expanded' : ''}>
            {link('/', 'Home')}
            {link('/about/', 'About us')}
            <div
              className="study"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse' && window.matchMedia('(min-width: 1001px)').matches)
                  setHovered(true)
              }}
              onPointerLeave={() => setHovered(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setStudy(false)
                  setHovered(false)
                }
              }}
            >
              <button
                aria-expanded={study || hovered}
                ref={dropdown}
                aria-controls="study-menu"
                onClick={() => {
                  setHovered(false)
                  setStudy(!study)
                }}
                className={['school', 'course', 'programmes'].includes(page.kind) ? 'active' : ''}
              >
                Study with us <Icon name="down" />
              </button>
              <div id="study-menu" onFocus={() => setStudy(true)} hidden={!study && !hovered}>
                <div>
                  <strong>By NQF level</strong>
                  {levels.map((level) => (
                    <Link key={level} to={'/programmes/?level=' + level}>
                      <Icon name="cap" />
                      NQF Level {level}
                    </Link>
                  ))}
                  <Link to="/programmes/">
                    <Icon name="layers" />
                    All programmes
                  </Link>
                </div>
                <div>
                  <strong>By school</strong>
                  {schoolKeys.map((s) => (
                    <Link key={s} to={schoolPath(s)}>
                      <Icon name={s} />
                      {schools[s]}
                    </Link>
                  ))}
                </div>
                <div>
                  <strong>Programme type</strong>
                  {Object.entries(routes).map(([type, label]) => (
                    <Link key={type} to={'/programmes/?type=' + type}>
                      <Icon
                        name={
                          type === 'certifications' ? 'award' : type === 'skills' ? 'book' : 'study'
                        }
                      />
                      {label}
                    </Link>
                  ))}
                </div>
                <div>
                  <strong>Admissions</strong>
                  <Link to="/admissions/">
                    <Icon name="admissions" />
                    How to apply
                  </Link>
                  <Link to="/faq/#entry">
                    <Icon name="cap" />
                    Entry requirements
                  </Link>
                  <Link to="/contact/?topic=prospectus#enquire">
                    <Icon name="book" />
                    Request prospectus
                  </Link>
                  <Link to="/contact/?topic=guidance#enquire">
                    <Icon name="chat" />
                    Help choosing a programme
                  </Link>
                </div>
              </div>
            </div>
            <div className="mobile-tools">{link('/admissions/', 'Admissions')}</div>
            {link('/faq/', 'FAQs')}
            {link('/contact/', 'Contact')}
            <div className="mobile-tools menu-actions">
              {action}
              <Link to="/contact/?topic=prospectus#enquire">
                <Icon name="book" /> Request prospectus
              </Link>
              <Link to="/contact/#visit">
                <Icon name="pin" /> Visit us
              </Link>
              <a href={enquiry()}>
                <Icon name="chat" /> {contact.whatsapp}
              </a>
              <a href={'mailto:' + contact.email}>
                <Icon name="mail" /> {contact.email}
              </a>
            </div>
          </nav>
          <div className="tools">
            <Link aria-current={page.kind === 'admissions' ? 'page' : undefined} to="/admissions/">
              How to apply
            </Link>
            {action}
            {search}
          </div>
        </div>
      </header>
      <nav aria-label="Quick navigation" className="tab-bar">
        {mobileTabs.map(({ name, icon, url, active }) => (
          <Link
            key={url}
            to={url}
            aria-current={active ? (page.path === url ? 'page' : 'location') : undefined}
            onClick={close}
          >
            <Icon name={icon} />
            {name}
          </Link>
        ))}
      </nav>
    </>
  )
}
