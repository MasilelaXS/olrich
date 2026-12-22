import { useEffect, useEffectEvent, useState, type RefObject } from 'react'
import { useVisible } from './useVisible'

export const slideDelay = 9000

export function useAutoRotation(
  root: RefObject<HTMLElement | null>,
  index: number,
  advance: () => void,
  enabled = true,
) {
  const visible = useVisible(root, 0.35)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [reading, setReading] = useState(false)
  const next = useEffectEvent(advance)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => setReduced(motion.matches)
    preference()
    motion.addEventListener('change', preference)
    return () => motion.removeEventListener('change', preference)
  }, [])

  const running = enabled && visible && !paused && !reduced && !reading
  useEffect(() => {
    if (!running) return
    // Give each newly selected item a full reading interval.
    const timer = window.setInterval(() => next(), slideDelay)
    return () => window.clearInterval(timer)
  }, [running, index])

  return { running, paused, reduced, setPaused, setReading }
}
