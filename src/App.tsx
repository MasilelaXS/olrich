import { PolicyPage } from './PolicyPage'
import { contact } from './content/contact'
import { useLayoutEffect, useRef } from 'react'
import { usePageMotion } from './components/usePageMotion'
import { Link, ScrollRestoration, useLocation, useNavigationType } from 'react-router'
import { About } from './About'
import { Home } from './Home'
import { Admissions, Contact, Faq } from './Admissions'
import { Catalogue, Course } from './StudyPages'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Masthead } from './components/Study'
import { type Page } from './content/site'

function Content({ page }: { page: Page }) {
  switch (page.kind) {
    case 'home':
      return <Home />
    case 'about':
      return <About />
    case 'programmes':
      return <Catalogue />
    case 'school':
      return <Catalogue school={page.school} />
    case 'course':
      return <Course course={page.course} />
    case 'admissions':
      return <Admissions />
    case 'contact':
      return <Contact />
    case 'faq':
      return <Faq />
    case 'policy':
      return <PolicyPage policy={page.policy} />
    case 'missing':
      return (
        <Masthead title="Page not found">
          <Link to="/programmes/">Find a programme</Link>
        </Masthead>
      )
  }
}

function PageMetadata({ page }: { page: Page }) {
  const title = page.title + ' | Olrich Academy'
  const url = contact.website + page.path
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      {page.kind === 'missing' ? (
        <meta name="robots" content="noindex" />
      ) : (
        <>
          <link rel="canonical" href={url} />
          <meta property="og:url" content={url} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={page.description} />
          <meta
            property="og:image"
            content={
              contact.website + '/assets/images/' + (page.image || 'classroom-1200') + '.webp'
            }
          />
        </>
      )}
    </>
  )
}
export default function App({ page }: { page: Page }) {
  const location = useLocation()
  const action = useNavigationType()
  const main = useRef<HTMLElement>(null)
  usePageMotion(main, page.path)
  useLayoutEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.focus({ preventScroll: true })
    } else if (action === 'PUSH') {
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [location, action])
  return (
    <>
      <PageMetadata page={page} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <main ref={main} id="main" tabIndex={-1}>
        <Content key={page.kind === 'contact' ? location.search : page.path} page={page} />
      </main>
      <Footer showEnquiry={page.kind === 'home'} />
      <ScrollRestoration />
    </>
  )
}
