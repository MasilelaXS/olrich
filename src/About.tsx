import { Link } from 'react-router'
import { creed, mission, missionGoals, recognition, values } from './content/academy'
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
      <section className="wrap about-hero" aria-labelledby="about-heading">
        <div>
          <Link to="/" className="home-link">
            <Icon name="arrow" />
            Home
          </Link>
          <h1 id="about-heading">
            About
            <br />
            <span>Olrich Academy</span>
          </h1>
          <p>
            We help people gain the digital and practical skills to find work, start a business and
            contribute to their communities.
          </p>
        </div>
        <img
          width="1100"
          height="1100"
          src="/assets/images/learning.webp"
          alt="A learner concentrating on her laptop"
          fetchPriority="high"
        />
      </section>
      <section className="story bg-mist" aria-labelledby="history">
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
      <section className="wrap pad principles" aria-label="Our approach">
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
            service. Learners arrive with different experiences, needs and ambitions. We take these
            differences into account when we teach and support them.
          </p>
          <Commitments title="Our commitments to learners and partners" items={creed} />
        </div>
      </section>
      <section className="culture bg-mist" aria-labelledby="values">
        <div className="wrap pad split">
          <div>
            <h2 className="display" id="values">
              Our organisational <span>values</span>
            </h2>
            <p>
              These ten values guide how we teach, make decisions and work with learners,
              colleagues, clients and our communities.
            </p>
          </div>
          <div>
            {values.map(({ name, description, commitment }, index) => (
              <details key={name} className="value">
                <summary>
                  <small aria-hidden="true">{String(index + 1).padStart(2, '0')}</small>
                  {name}
                  <Icon name="down" />
                </summary>
                <div className="description pb-6">
                  <p>{description}</p>
                  <p>
                    <strong>Our commitment</strong>
                    <br />
                    {commitment}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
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
