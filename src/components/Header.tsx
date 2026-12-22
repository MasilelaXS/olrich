import { Link } from 'react-router'
import { useQuery } from '../useQuery'
import { useRef, useState } from 'react'
import { contact, enquiry } from '../content/contact'
import { schools, schoolKeys, routes } from '../content/programmes'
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
  const toggle = useRef<HTMLButtonElement>(null)
  const dropdown = useRef<HTMLButtonElement>(null)
  const close = () => {
    setStudy(false)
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
          if (study) {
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
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setStudy(false)
              }}
            >
              <button
                aria-expanded={study}
                ref={dropdown}
                aria-controls="study-menu"
                onClick={() => setStudy(!study)}
                className={['school', 'course', 'programmes'].includes(page.kind) ? 'active' : ''}
              >
                Study with us <Icon name="down" />
              </button>
              <div id="study-menu" hidden={!study}>
                <div>
                  <strong>Our schools</strong>
                  {schoolKeys.map((s) => (
                    <Link to={schoolPath(s)} key={s}>
                      {schools[s]}
                    </Link>
                  ))}
                </div>
                <div>
                  <strong>Study options</strong>
                  {Object.entries(routes).map(([type, label]) => (
                    <Link key={type} to={'/programmes/?type=' + type}>
                      {label}
                    </Link>
                  ))}
                </div>
                <Link to="/programmes/">
                  Explore all programmes <Icon name="arrow" />
                </Link>
              </div>
            </div>
            {link('/admissions/', 'Admissions')}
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
            {search}
            {action}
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
