import { Link } from 'react-router'
import { Hero } from './components/Hero'
import { QuickSearch, Schools, Highlights } from './components/Study'
import { FaqPreview } from './Admissions'
import { Icon } from './components/Icon'
import { photo } from './content/site'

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
          src={photo('classroom-1200')}
          srcSet={`${photo('classroom-720')} 720w, ${photo('classroom-1200')} 1200w`}
          sizes="(max-width:760px) 100vw, 50vw"
          alt="A facilitator working with a learner at a computer"
        />
        <div className="intro-copy">
          <h2 id="intro-title" className="display">
            Olrich Academy, Groblersdal
          </h2>
          <p>
            In 2005, we began helping people in our community get access to computers.
            We opened Olrich Academy in 2014. Our two schools now offer training in
            computing, data science and business.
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
