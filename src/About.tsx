import { Masthead } from './components/Study'
import { ValueExplorer } from './components/ValueExplorer'
import { creed, mission, missionGoals, recognition } from './content/academy'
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
        <p>
          Olrich Academy offers training in technology and business in Groblersdal, Limpopo.
        </p>
      </Masthead>
      <section className="story wrap pad" aria-labelledby="history">
        <div>
          <h2 id="history" className="display">Our story</h2>
          <div className="dates">
            <div>
              <h3>2005</h3>
              <p>
                Our organisation began by helping people get access to computers and learn how to use them.
              </p>
            </div>
            <div>
              <h3>2014</h3>
              <p>
                We established our Training Solutions Division and launched Olrich Academy to
                offer formal qualifications and practical training.
              </p>
            </div>
          </div>
        </div>
        <img src="/assets/images/tutoring.webp" loading="lazy" width="764" height="508"
          alt="A tutor guiding a learner through a task on a laptop" />
      </section>
      <section className="vision" aria-labelledby="vision">
        <div className="wrap pad">
          <h2 className="display" id="vision">Our vision</h2>
          <p>
            We want people in our community to have access to training that meets international
            standards and teaches the skills employers need.
          </p>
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
            <p>
              We adapt our teaching to what learners already know and what they want to do next.
              Our commitments set out what learners and partners can expect from us.
            </p>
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
    </>
  )
}
