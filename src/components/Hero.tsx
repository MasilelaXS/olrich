import { Reveal } from './Reveal'
import { Link } from 'react-router'
import { useState } from 'react'
import { photo, schoolPath } from '../content/site'
import { Icon } from './Icon'

function Portrait({ overlay = false }: { overlay?: boolean }) {
  return (
    <img
      className={overlay ? 'portrait detail' : 'portrait'}
      alt={overlay ? '' : 'A smiling learner in a sunlit study area'}
      width="1254"
      height="1254"
      fetchPriority="high"
      src="/assets/images/learner-1254.webp"
      srcSet="/assets/images/learner-640.webp 640w, /assets/images/learner-960.webp 960w, /assets/images/learner-1254.webp 1254w"
      sizes="(max-width: 760px) 100vw, (max-width: 1000px) max(56vw, 502px), 54vw"
    />
  )
}
const slides = [
  {
    first: 'Your future',
    last: 'starts here',
    description:
      'Explore occupational qualifications, skills programmes and professional certifications in technology and business.',
    link: '/programmes/',
    label: 'Explore programmes',
  },
  {
    first: 'Build your',
    last: 'IT skills',
    description: 'Learn to develop software, work with data or keep computer networks running.',
    image: 'cloud',
    link: schoolPath('it'),
    label: 'Explore IT programmes',
  },
  {
    first: 'Start your',
    last: 'business',
    description: 'Learn how to test your business idea, find customers and manage your finances.',
    image: 'venture',
    link: schoolPath('business'),
    label: 'Explore business studies',
  },
]
export function Hero() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  return (
    <section className="hero" aria-labelledby="heading">
      <div className="visual">
        {/* The foreground mask belongs to this portrait and shares its precise crop. */}
        <svg className="sprite" aria-hidden="true">
          <defs>
            <clipPath clipPathUnits="objectBoundingBox" id="braids">
              <path
                transform="scale(0.00079744816587)"
                d="M538 247 Q533 223 550 199 Q536 190 541 177 Q546 168 559 163 L555 146 L555 112 L556 99 L568 86 L582 74 L593 69 Q605 45 629 39 Q637 30 658 43 Q664 37 675 42 Q696 31 717 38 L733 48 L749 68 L720 189 L633 300 L527 328 L516 307 L530 271 Z"
              />
            </clipPath>
          </defs>
        </svg>
        <div className="frame">
          <div className="window">
            {slide.image ? (
              <img className="portrait alternative" src={photo(slide.image)} alt="" />
            ) : (
              <Portrait />
            )}
          </div>
          {!slide.image && <Portrait overlay />}
        </div>
      </div>
      <div className="copy">
        <div className="eyebrow mb-3">
          <Icon name="pin" />
          Groblersdal, Limpopo
        </div>
        <Reveal value={index}>
          <h1 id="heading">
            {slide.first}
            <br />
            <span>{slide.last}</span>
          </h1>
          <p>{slide.description}</p>
        </Reveal>
        <div className="actions">
          <Link to={slide.link} className="cta">
            {slide.label}
            <Icon name="arrow" />
          </Link>
          <Link to="/admissions/" className="secondary">
            How to apply <Icon name="up" />
          </Link>
        </div>
        <div
          className="slider font-bold text-[13px]"
          role="group"
          aria-label="Featured study options"
        >
          <button
            className="icon size-[46px] justify-center"
            aria-label="Previous slide"
            onClick={() => setIndex((index + slides.length - 1) % slides.length)}
          >
            <Icon name="prev" />
          </button>
          <span aria-hidden="true">0{index + 1}</span>
          <div aria-hidden="true">
            {slides.map((s, i) => (
              <i className={i === index ? 'selected' : ''} key={s.last} />
            ))}
          </div>
          <span aria-hidden="true">0{slides.length}</span>
          <button
            className="icon size-[46px] justify-center"
            aria-label="Next slide"
            onClick={() => setIndex((index + 1) % slides.length)}
          >
            <Icon name="next" />
          </button>
        </div>
      </div>
    </section>
  )
}
