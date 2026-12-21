import { useRef, useState } from 'react'
import { enquiry } from '../content/contact'
import { Icon } from './Icon'

export function Header({ about }: { about: boolean }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const search = (
    <a
      className="icon"
      href="/#search-programmes"
      aria-label="Search programmes"
      onClick={() => setOpen(false)}
    >
      <Icon name="search" />
    </a>
  )
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="bar">
        <a className="brand" href="/" aria-label="Olrich Academy home">
          <img
            src="/assets/brand/olrich-logo.png"
            width="960"
            height="293"
            alt="Olrich Academy — Touch of Technology in Education"
          />
        </a>
        <div className="mobile-tools">
          {search}{' '}
          <button
            type="button"
            ref={toggle}
            className="icon menu"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="navigation"
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
        <nav
          aria-label="Main"
          id="navigation"
          className={open ? 'expanded' : ''}
          onClick={() => setOpen(false)}
        >
          <a className="mobile-home" href="/" aria-current={about ? undefined : 'page'}>
            Home
          </a>
          <a href="/about/" aria-current={about ? 'page' : undefined}>
            About Olrich
          </a>
          <a href="/#programmes">
            Study with us <Icon name="down" />
          </a>
          <a href="#admissions">Admissions</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="tools">
          {search}
          <a className="cta" href={enquiry()}>
            Enquire now <Icon name="up" />
          </a>
        </div>
      </div>
    </header>
  )
}
