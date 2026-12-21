import { useRef, useState } from 'react'
import { contact, enquiry } from '../content/contact'
import { schools, schoolKeys, routes } from '../content/programmes'
import { contactPath, schoolPath, type Page } from '../content/site'
import { Icon } from './Icon'

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Olrich Academy home">
      <img
        src="/assets/brand/olrich-logo.png"
        width="960"
        height="293"
        alt="Olrich Academy — Touch of Technology in Education"
      />
    </a>
  )
}
export function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  const [study, setStudy] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const dropdown = useRef<HTMLButtonElement>(null)
  const close = () => {
    setStudy(false)
    setOpen(false)
  }
  const link = (url: string, label: string) => (
    <a href={url} aria-current={url === page.path ? 'page' : undefined}>
      {label}
    </a>
  )
  const search = (
    <a className="icon" href="/programmes/#search-programmes" aria-label="Search programmes">
      <Icon name="search" />
    </a>
  )
  const action = (
    <a
      className="cta"
      href={
        page.kind === 'course'
          ? contactPath(page.course)
          : page.kind === 'contact'
            ? '#enquire'
            : '/contact/#enquire'
      }
    >
      Enquire now <Icon name="up" />
    </a>
  )
  return (
    <>
      <div className="utility" role="navigation" aria-label="Contact shortcuts">
        <div className="bar">
          <a href={enquiry()}>
            <Icon name="chat" />
            {contact.whatsapp}
          </a>
          <a className="email" href={'mailto:' + contact.email}>
            <Icon name="mail" />
            {contact.email}
          </a>
          <a className="visit" href="/contact/#visit">
            <Icon name="pin" />
            Visit us
          </a>
          <a href="/contact/?topic=prospectus#enquire">
            <Icon name="book" />
            Request prospectus
          </a>
        </div>
      </div>
      <header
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
              className="icon menu"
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
                    <a href={schoolPath(s)} key={s}>
                      {schools[s]}
                    </a>
                  ))}
                </div>
                <div>
                  <strong>Study options</strong>
                  {Object.entries(routes).map(([type, label]) => (
                    <a key={type} href={'/programmes/?type=' + type}>
                      {label}
                    </a>
                  ))}
                </div>
                <a href="/programmes/">
                  Explore all programmes <Icon name="arrow" />
                </a>
              </div>
            </div>
            {link('/admissions/', 'Admissions')}
            {link('/faq/', 'FAQs')}
            {link('/contact/', 'Contact')}
            <div className="mobile-tools">{action}</div>
          </nav>
          <div className="tools">
            {search}
            {action}
          </div>
        </div>
      </header>
    </>
  )
}
