import { Masthead } from './components/Study'
import { ValueExplorer } from './components/ValueExplorer'
import { about, closingStatements, creed, history, mission, missionGoals, philosophy, recognition, vision } from './content/academy'
import { banners } from './content/site'
import { Icon } from './components/Icon'

function Commitments({ title, items }: { title: string; items: string[] }) {
  return (
    <details className="commitments">
      <summary>
        {title} <Icon name="down" />
      </summary>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  )
}

export function About() {
  const [introduction, approach, outcomes, pledge] = about

  return (
    <>
      <Masthead title="About Olrich Academy" image={banners.about}>
        <p>Olrich Academy offers training in technology and business in Groblersdal, Limpopo.</p>
      </Masthead>
      <section className="story wrap pad grid-cols-1 desktop:grid-cols-2 gap-y-10 desktop:gap-y-14" aria-labelledby="history">
        <div className="self-center">
          <h2 id="history" className="display">Our story</h2>
          <div className="grid gap-4">
            <p>{introduction}</p>
            <p>{pledge}</p>
          </div>
        </div>
        <img src="/assets/images/tutoring.webp" loading="lazy" width="764" height="508"
          alt="Two learners working together on a laptop" />
        <div className="dates grid gap-panel desktop:col-span-2 desktop:grid-cols-2 desktop:gap-x-[var(--column-gap)]">
          {history.map(({ year, description }) => (
            <div key={year}>
              <h3>{year}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-panel desktop:col-span-2 desktop:grid-cols-2 desktop:gap-x-[var(--column-gap)]">
          <p>{approach}</p>
          <p>{outcomes}</p>
        </div>
      </section>
      <section className="vision" aria-labelledby="vision">
        <div className="wrap pad">
          <h2 className="display" id="vision">Our vision</h2>
          <p>{vision}</p>
        </div>
      </section>
      <section className="principles bg-mist" aria-label="Our approach">
        <div className="wrap pad">
          <div>
            <h2 className="display">Our mission</h2>
            <p>{mission}</p>
            <Commitments title="How we put our mission into practice" items={missionGoals} />
          </div>
          <div>
            <h2 className="display">Our philosophy and creed</h2>
            <p>{philosophy}</p>
            <Commitments title="Our commitments to learners and partners" items={creed} />
          </div>
        </div>
      </section>
      <ValueExplorer />
      <section className="bg-mist" aria-labelledby="recognition">
        <div className="wrap pad split recognition">
          <h2 className="display" id="recognition">Accreditation and Institutional Recognition</h2>
          <ul>
            {recognition.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-inverse closing-band" aria-labelledby="closing-statement">
        <div className="wrap pad split">
          <h2 className="display" id="closing-statement">Building skills. Creating opportunities. Empowering futures.</h2>
          <div className="grid gap-4">
            {closingStatements.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
    </>
  )
}
