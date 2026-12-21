import { Link } from 'react-router'
import { Hero } from './components/Hero'
import { QuickSearch, Schools, Highlights } from './components/Study'
import { Steps, FaqPreview } from './Admissions'
import { Icon } from './components/Icon'

export function Home() {
  return (
    <>
      <Hero />
      <QuickSearch />
      <Schools />
      <Highlights />
      <section
        className="intro bg-mist tablet:grid tablet:grid-cols-2 tablet:items-center"
        aria-labelledby="intro-title"
      >
        <img
          loading="lazy"
          width="1200"
          height="800"
          src="/assets/images/classroom-1200.webp"
          srcSet="/assets/images/classroom-720.webp 720w, /assets/images/classroom-1200.webp 1200w"
          sizes="(max-width:760px) 100vw, 50vw"
          alt="A facilitator working with a learner at a computer"
        />
        <div>
          <h2 id="intro-title" className="display">
            Building skills.
            <br />
            <span>Creating opportunities.</span>
            <br />
            Empowering futures.
          </h2>
          <p>
            At Olrich Academy in Groblersdal, you can learn to use a computer, develop software or
            plan a business. Our training starts with what you already know and helps you apply new
            skills at work or in your own venture.
          </p>
          <Link className="secondary" to="/about/">
            About Olrich Academy <Icon name="arrow" />
          </Link>
        </div>
      </section>
      <Steps />
      <div className="bg-mist">
        <FaqPreview />
      </div>
    </>
  )
}
