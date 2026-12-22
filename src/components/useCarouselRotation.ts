import { useEffect, useRef, useState } from 'react'
import type { UseEmblaCarouselType } from 'embla-carousel-react'
import { useAutoRotation } from './useAutoRotation'

type Carousel = UseEmblaCarouselType[1]

// Embla may disable looping when the measured slides cannot fill the viewport.
export function stepSlide(carousel: Carousel, direction: 'next' | 'previous') {
  if (!carousel) return
  if (direction === 'next') {
    if (carousel.canScrollNext()) carousel.scrollNext()
    else carousel.scrollTo(0)
  } else if (carousel.canScrollPrev()) {
    carousel.scrollPrev()
  } else {
    carousel.scrollTo(carousel.scrollSnapList().length - 1)
  }
}

export function useCarouselRotation(carousel: Carousel, index: number) {
  const root = useRef<HTMLElement>(null)
  const [dragging, setDragging] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!carousel) return
    const hold = () => setDragging(true)
    const release = () => setDragging(false)
    carousel.on('pointerDown', hold).on('pointerUp', release).on('reInit', release)
    return () => {
      carousel.off('pointerDown', hold).off('pointerUp', release).off('reInit', release)
    }
  }, [carousel])

  const rotation = useAutoRotation(
    root,
    index,
    () => stepSlide(carousel, 'next'),
    !!carousel && !hovering && !dragging,
  )
  return { root, ...rotation, setHovering }
}
