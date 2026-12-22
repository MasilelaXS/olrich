import useEmblaCarousel from 'embla-carousel-react'
import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { photo, schoolPath } from '../content/site'
import { slideDelay } from './useAutoRotation'
import { useCarouselRotation, stepSlide } from './useCarouselRotation'
import { Icon } from './Icon'

const slides = [
  {
    first: 'Your future',
    last: 'starts here',
    description:
      'Study technology or business at Olrich Academy. Choose a short skills programme, an occupational qualification or a professional certification.',
    shortDescription: 'Study technology or business with us in Groblersdal, Limpopo.',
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
    description:
      'Test a business idea, find your first customers and put together a budget for your new venture.',
    shortDescription: 'Test a business idea, find customers and manage your finances.',
    image: 'venture',
    link: schoolPath('business'),
    label: 'Explore business',
  },
]

function HeroSlide({
  slide,
  active,
  position,
}: {
  slide: (typeof slides)[number]
  active: boolean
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
    >
      <div className="visual">
        <img
          className="portrait"
          src={photo(slide.image ?? 'learner-1254')}
          srcSet={
            slide.image
              ? undefined
              : '/assets/images/learner-640.webp 640w, /assets/images/learner-960.webp 960w, /assets/images/learner-1254.webp 1254w'
          }
          sizes="(max-width: 760px) 100vw, 52vw"
          alt={slide.image ? '' : 'A learner in a sunlit study area'}
          draggable={false}
          fetchPriority={position === 1 ? 'high' : 'low'}
        />
      </div>
      <div className="copy">
        <div className="eyebrow">Groblersdal, Limpopo</div>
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
            How to apply
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    duration: 30,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })
  const [index, setIndex] = useState(0)
  const { root, running, paused, reduced, setPaused, setReading, setHovering } =
    useCarouselRotation(carousel, index)

  useEffect(() => {
    if (!carousel) return
    const sync = () => setIndex(carousel.selectedScrollSnap())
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
      <div ref={viewport} className="overflow-hidden">
        <div className="hero-track">
          {slides.map((slide, i) => (
            <HeroSlide slide={slide} key={slide.link} active={index === i} position={i + 1} />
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
