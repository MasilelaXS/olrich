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
export function Hero() {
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
            <Portrait />
          </div>
          <Portrait overlay />
        </div>
      </div>
      <div className="copy">
        <h1 id="heading">
          Your future
          <br />
          <span>starts here</span>
        </h1>
        <p>
          Explore occupational qualifications and skills programmes in technology, data science and
          business.
        </p>
        <div className="actions">
          <a href="#programmes" className="cta">
            Explore programmes <Icon name="arrow" />
          </a>
          <a href="#admissions" className="secondary">
            Speak to admissions <Icon name="up" />
          </a>
        </div>
      </div>
    </section>
  )
}
