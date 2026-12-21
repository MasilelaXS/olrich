import { About } from './About'
import { Home } from './Home'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

export default function App({ about }: { about: boolean }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header about={about} />
      <main id="main">{about ? <About /> : <Home />}</main>
      <Footer />
    </>
  )
}
