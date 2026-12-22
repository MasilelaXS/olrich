import { useEffect, useState } from 'react'
import type { UseEmblaCarouselType } from 'embla-carousel-react'

export const slideDelay = 6500

export function useCarouselRotation(carousel: UseEmblaCarouselType[1]) {
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!carousel) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => setReduced(motion.matches)
    preference()
    motion.addEventListener('change', preference)

    let onScreen = false
    const refresh = () => setVisible(onScreen && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.intersectionRatio >= 0.35
        refresh()
      },
      { threshold: 0.35 },
    )
    observer.observe(carousel.rootNode())
    document.addEventListener('visibilitychange', refresh)
    const stop = () => setPaused(true)
    carousel.on('pointerDown', stop)
    return () => {
      carousel.off('pointerDown', stop)
      observer.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      motion.removeEventListener('change', preference)
    }
  }, [carousel])

  const running = visible && !paused && !reduced && !hovering
  useEffect(() => {
    if (!carousel || !running) return
    const timer = window.setInterval(() => carousel.scrollNext(), slideDelay)
    return () => window.clearInterval(timer)
  }, [carousel, running])

  return { running, paused, reduced, setPaused, setHovering }
}
