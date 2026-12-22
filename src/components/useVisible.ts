import { useEffect, useState, type RefObject } from 'react'

// Suspend decorative motion and timers outside the viewport or in a hidden tab.
export function useVisible(ref: RefObject<HTMLElement | null>, threshold = 0) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    let inView = true
    const refresh = () => setVisible(inView && !document.hidden)
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting && entry.intersectionRatio >= threshold
              refresh()
            },
            { threshold },
          )
    if (observer) observer.observe(node)
    else refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [ref, threshold])
  return visible
}
