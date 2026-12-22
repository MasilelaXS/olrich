import { Masthead } from './components/Study'
import { ValueExplorer } from './components/ValueExplorer'
import { about, closingStatements, creed, mission, missionGoals, philosophy, recognition, vision } from './content/academy'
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
  return (
    <>
      <Masthead title="About Olrich Academy" image={banners.about}>
        <p>{about[0]}</p>
      </Masthead>
      <section className="story wrap pad" aria-labelledby="history">
        <div>
          <h2 id="history" className="display">Our story</h2>
          <div className="dates">
            <div><h3>2005 – 2014</h3><p>{about[1]}</p></div>
          </div>
          {about.slice(2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <img src="/assets/images/tutoring.webp" loading="lazy" width="764" height="508"
          alt="A tutor guiding a learner through a task on a laptop" />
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
      <section className="wrap pad split recognition" aria-labelledby="recognition">
        <h2 className="display" id="recognition">Accreditation and Institutional Recognition</h2>
        <ul>
          {recognition.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
      <section className="wrap pad" aria-labelledby="closing-statement">
        <h2 className="display" id="closing-statement">Building skills. Creating opportunities. Empowering futures.</h2>
        {closingStatements.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
    </>
  )
}
