import { useRef, useState } from 'react'
import { useAutoRotation } from './useAutoRotation'
import { values, valuesIntroduction } from '../content/academy'
import { asset } from '../content/site'
import { Icon } from './Icon'

// Centres of the ten original dots on the 668 × 718 emblem, top to bottom.
// These are transparent controls. The artwork supplies every dot.
const centres = [
  [227, 51],
  [157, 101],
  [102, 169],
  [58, 246],
  [42, 338],
  [47, 428],
  [76, 508],
  [124, 576],
  [190, 629],
  [266, 661],
]

export function ValueExplorer() {
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(false)
  function choose(index: number) {
    setExpanded(false)
    setSelected(index)
  }
  const move = (step: number) => choose((selected + step + values.length) % values.length)
  const reader = useRef<HTMLDivElement>(null)
  const { running, paused, reduced, setPaused, setReading } = useAutoRotation(
    reader,
    selected,
    () => move(1),
    !expanded,
  )
  return (
    <section className="wrap pad culture" aria-labelledby="values">
      <div className="values-heading">
        <h2 className="display" id="values">Our organisational <span>values</span></h2>
        {valuesIntroduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div
        className="value-explorer"
        onFocusCapture={(event) =>
          setReading(event.target.matches('button:focus-visible:not(.value-toggle)'))
        }
        onBlurCapture={() => setReading(false)}
      >
        <div className="value-emblem">
          <img
            src={asset('assets/brand/olrich-values.png')}
            width="668"
            height="718"
            alt="Olrich Academy emblem with ten crimson dots"
            loading="lazy"
          />
          <div role="group" aria-label="Choose a value on the emblem">
            {values.map(({ name }, i) => {
              const [x, y] = centres[i]
              return (
                <button
                  key={name}
                  aria-label={`${i + 1}. ${name}`}
                  title={name}
                  aria-pressed={i === selected}
                  style={{ left: (x / 668) * 100 + '%', top: (y / 718) * 100 + '%' }}
                  onClick={() => choose(i)}
                />
              )
            })}
          </div>
        </div>
        <div ref={reader} className="value-reader">
          <div className="value-controls">
            <span className="eyebrow">
              Value {String(selected + 1).padStart(2, '0')} of {values.length}
            </span>
            {!reduced && (
              <button
                className="value-toggle"
                aria-label={paused || expanded ? 'Play values' : 'Pause values'}
                onClick={() => {
                  setExpanded(false)
                  setPaused(!paused && !expanded)
                }}
              >
                <Icon name={paused || expanded ? 'play' : 'pause'} />
              </button>
            )}
            <button aria-label="Previous value" onClick={() => move(-1)}>
              <Icon name="prev" />
            </button>
            <button aria-label="Next value" onClick={() => move(1)}>
              <Icon name="next" />
            </button>
          </div>
          <div className="value-pages" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
            {values.map(({ name, description, commitment }, i) => (
              <article key={name} className="value" data-active={i === selected}>
                <h3>{name}</h3>
                <div className="pledge">
                  <strong>Our commitment</strong>
                  <p>{commitment}</p>
                </div>
                <button
                  className="value-more"
                  aria-expanded={expanded && i === selected}
                  aria-controls={`value-description-${i}`}
                  onClick={() => setExpanded(!expanded)}
                >
                  {expanded && i === selected ? 'Show less' : 'Read more about ' + name.toLowerCase()}
                  <Icon name="down" />
                </button>
                <p id={`value-description-${i}`} className="value-description">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
