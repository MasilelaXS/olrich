import useEmblaCarousel from 'embla-carousel-react'
import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { photo, schoolPath } from '../content/site'
import { slideDelay } from './useAutoRotation'
import { useCarouselRotation, stepSlide } from './useCarouselRotation'
import { Icon } from './Icon'

function Portrait({ overlay = false }: { overlay?: boolean }) {
  return (
    <img
      className={overlay ? 'portrait detail' : 'portrait'}
      alt={overlay ? '' : 'A smiling learner in a sunlit study area'}
      draggable={false}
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
    shortDescription: 'Explore technology and business programmes at Olrich Academy.',
    link: '/programmes/',
    label: 'Explore programmes',
  },
  {
    first: 'Build your',
    last: 'IT skills',
    description: 'Learn to develop software, work with data or keep computer networks running.',
    shortDescription: 'Learn software development, data analysis and networking.',
    image: 'cloud',
    link: schoolPath('it'),
    label: 'Explore IT courses',
  },
  {
    first: 'Start your',
    last: 'business',
    description: 'Learn how to test your business idea, find customers and manage your finances.',
    shortDescription: 'Test a business idea, find customers and manage your finances.',
    image: 'venture',
    link: schoolPath('business'),
    label: 'Explore business',
  },
]

function HeroSlide({
  slide,
  active,
  exiting,
  position,
}: {
  slide: (typeof slides)[number]
  active: boolean
  exiting: boolean
  position: number
}) {
  const Heading = active ? 'h1' : 'h2'
  return (
    <div
      className="hero-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={`${position} of ${slides.length}`}
      inert={!active}
      data-exiting={exiting || undefined}
      style={{ translate: `${(1 - position) * 100}% 0` }}
    >
      <div className="visual">
        <div className="frame">
          <div className="window">
            {slide.image ? (
              <img
                className="portrait alternative"
                src={photo(slide.image)}
                alt=""
                draggable={false}
                fetchPriority="low"
              />
            ) : (
              <Portrait />
            )}
          </div>
          {!slide.image && <Portrait overlay />}
        </div>
      </div>
      <div className="copy">
        <div className="eyebrow">
          <Icon name="pin" />
          Groblersdal, Limpopo
        </div>
        <Heading className="hero-title">
          {slide.first}
          <br />
          <span>{slide.last}</span>
        </Heading>
        <p>
          <span className="full-description">{slide.description}</span>
          <span className="short-description">{slide.shortDescription}</span>
        </p>
        <div className="actions">
          <Link to={slide.link} className="cta">
            {slide.label}
            <Icon name="arrow" />
          </Link>
          <Link to="/admissions/" className="secondary">
            How to apply <Icon name="up" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    duration: 0,
  })
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 })
  const { root, running, paused, reduced, setPaused, setReading, setHovering } =
    useCarouselRotation(carousel, index)

  useEffect(() => {
    if (!carousel) return
    const sync = () => {
      const next = carousel.selectedScrollSnap()
      setSlide((current) =>
        current.index === next ? current : { index: next, previous: current.index },
      )
    }
    sync()
    carousel.on('select', sync).on('reInit', sync)
    return () => {
      carousel.off('select', sync).off('reInit', sync)
    }
  }, [carousel])

  return (
    <section
      ref={root}
      className="hero"
      aria-label="Featured study options"
      aria-roledescription="carousel"
      onFocusCapture={(event) =>
        setReading(
          !!event.target.closest('a') ||
            event.target.matches('.slider button:focus-visible:not(.rotation-toggle)'),
        )
      }
      onBlurCapture={() => setReading(false)}
      onPointerOver={(event) => {
        if (event.pointerType === 'mouse') setHovering(!!(event.target as Element).closest('a'))
      }}
      onPointerLeave={() => setHovering(false)}
    >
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

      <div ref={viewport} className="overflow-hidden">
        <div className="hero-track">
          {slides.map((slide, i) => (
            <HeroSlide
              slide={slide}
              key={slide.link}
              active={index === i}
              exiting={previous === i}
              position={i + 1}
            />
          ))}
        </div>
      </div>
      <div
        className="slider"
        role="group"
        aria-label="Slide controls"
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return
          if (event.key === 'ArrowLeft') stepSlide(carousel, 'previous')
          else if (event.key === 'ArrowRight') stepSlide(carousel, 'next')
          else return
          event.preventDefault()
        }}
      >
        {!reduced && (
          <button
            className="rotation-toggle"
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setPaused(!paused)}
          >
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
        )}
        <button aria-label="Previous slide" onClick={() => stepSlide(carousel, 'previous')}>
          <Icon name="prev" />
        </button>
        <button aria-label="Next slide" onClick={() => stepSlide(carousel, 'next')}>
          <Icon name="next" />
        </button>
        <div className="slide-links" data-running={running}>
          {slides.map((slide, i) => (
            <button
              key={slide.link}
              aria-label={`Show slide ${i + 1}, ${slide.first} ${slide.last}`}
              aria-current={index === i ? 'true' : undefined}
              onClick={() => carousel?.scrollTo(i)}
            >
              <span style={{ animationDuration: slideDelay + 'ms' }} />
            </button>
          ))}
        </div>
        <span aria-live={running ? 'off' : 'polite'} aria-atomic="true" className="sr-only">
          {index + 1} of {slides.length}. {slides[index].first} {slides[index].last}
        </span>
      </div>
    </section>
  )
}
