import { useEffect, useRef, useState } from 'react'
import type { UseEmblaCarouselType } from 'embla-carousel-react'
import { useVisible } from './useVisible'

export const slideDelay = 9000

export function useCarouselRotation(carousel: UseEmblaCarouselType[1], index: number) {
  const root = useRef<HTMLElement>(null)
  const visible = useVisible(root, 0.35)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [reading, setReading] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => setReduced(motion.matches)
    preference()
    motion.addEventListener('change', preference)
    return () => motion.removeEventListener('change', preference)
  }, [])

  useEffect(() => {
    if (!carousel) return
    const hold = () => setDragging(true)
    const release = () => setDragging(false)
    carousel.on('pointerDown', hold).on('pointerUp', release).on('reInit', release)
    return () => {
      carousel.off('pointerDown', hold).off('pointerUp', release).off('reInit', release)
    }
  }, [carousel])

  const running = visible && !paused && !reduced && !hovering && !dragging && !reading
  useEffect(() => {
    if (!carousel || !running) return
    // Each selection, including a swipe or arrow click, gets a fresh reading interval.
    const timer = window.setTimeout(() => carousel.scrollNext(), slideDelay)
    return () => window.clearTimeout(timer)
  }, [carousel, running, index])

  return { root, running, paused, reduced, setPaused, setReading, setHovering }
}
