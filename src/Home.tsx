import { Link } from 'react-router'
import { Hero } from './components/Hero'
import { QuickSearch, Schools, Highlights } from './components/Study'
import { FaqPreview } from './Admissions'
import { Icon } from './components/Icon'

export function Home() {
  return (
    <>
      <Hero />
      <QuickSearch />
      <Schools />
      <Highlights />
      <section className="intro wrap pad" aria-labelledby="intro-title">
        <img
          loading="lazy"
          width="1200"
          height="800"
          src="/assets/images/classroom-1200.webp"
          srcSet="/assets/images/classroom-720.webp 720w, /assets/images/classroom-1200.webp 1200w"
          sizes="(max-width:760px) 100vw, 50vw"
          alt="A facilitator working with a learner at a computer"
        />
        <div className="intro-copy">
          <h2 id="intro-title" className="display">
            Learning in Groblersdal
          </h2>
          <p>
            Our organisation began in 2005 to help more people access technology. We opened
            Olrich Academy in 2014. Today, you can take your first computer class here or
            train to manage a cloud network.
          </p>
          <Link className="secondary" to="/about/">
            About Olrich Academy <Icon name="arrow" />
          </Link>
        </div>
      </section>
      <div className="bg-mist">
        <FaqPreview />
      </div>
    </>
  )
}
