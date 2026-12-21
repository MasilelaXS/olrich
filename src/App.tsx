import { About } from './About'
import { Home } from './Home'
import { Admissions, Contact, Faq } from './Admissions'
import { Catalogue, Course } from './StudyPages'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Masthead } from './components/Study'
import type { Page } from './content/site'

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
    case 'missing':
      return (
        <Masthead title="Page not found">
          <a href="/programmes/">Find a programme</a>
        </Masthead>
      )
  }
}
export default function App({ page }: { page: Page }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main">
        <Content page={page} />
      </main>
      <Footer
        showEnquiry={page.kind !== 'contact'}
        course={page.kind === 'course' ? page.course : undefined}
      />
    </>
  )
}
