import { Masthead } from './components/Study'
import { ValueExplorer } from './components/ValueExplorer'
import { creed, mission, missionGoals, recognition } from './content/academy'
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
      <Masthead title="About Olrich Academy" image="classroom-1200">
        <p>
          We help people gain the digital and practical skills to find work, start a business and
          contribute to their communities.
        </p>
      </Masthead>
      <section className="story" aria-labelledby="history">
        <div className="wrap pad">
          <h2 id="history" className="display">
            Our <span>story</span>
          </h2>
          <div className="dates">
            <div>
              <h3>2005</h3>
              <p>
                Our organisation began in response to the digital divide. We wanted to bring
                technology, knowledge and practical support closer to the people who needed them.
              </p>
            </div>
            <div>
              <h3>2014</h3>
              <p>
                Olrich Academy began when we established our Training Solutions Division. Our work
                in technology and community development grew to include structured education,
                accredited training and skills development.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="principles bg-mist" aria-label="Our approach">
        <div className="wrap pad">
          <div>
            <h2 className="display">
              Our <span>vision</span>
            </h2>
            <p>
              We aim to lead in education and training that meets the needs of the job market and
              measures up to international standards. We want our work to stand out for its quality,
              innovation, accessibility and contribution to individual and community development.
            </p>
          </div>
          <div>
            <h2 className="display">
              Our <span>mission</span>
            </h2>
            <p>{mission}</p>
            <Commitments title="How we put our mission into practice" items={missionGoals} />
          </div>
          <div>
            <h2 className="display">
              Our philosophy <span>and creed</span>
            </h2>
            <p>
              We build trust through professional conduct, mutual respect and the quality of our
              service. Learners arrive with different experiences, needs and ambitions. We take
              these differences into account when we teach and support them.
            </p>
            <Commitments title="Our commitments to learners and partners" items={creed} />
          </div>
        </div>
      </section>
      <ValueExplorer />
      <section className="wrap pad split recognition" aria-labelledby="recognition">
        <h2 className="display" id="recognition">
          Accreditation and <span>Institutional Recognition</span>
        </h2>
        <ul>
          {recognition.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
