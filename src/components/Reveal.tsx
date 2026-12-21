import { useRef, useLayoutEffect, type ReactNode } from 'react'
import { useAnimate } from 'motion/react-mini'

// Keep initial HTML visible, then animate only user-initiated content changes.
export function Reveal({ value, children }: { value: string | number; children: ReactNode }) {
  const previous = useRef(value)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  useLayoutEffect(() => {
    if (previous.current === value) return
    previous.current = value
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const controls = animate(
      scope.current,
      { opacity: [0.35, 1], transform: ['translateY(6px)', 'translateY(0)'] },
      { duration: 0.2, ease: 'easeOut' },
    )
    return () => controls.stop()
  }, [value, scope, animate])
  return (
    <div ref={scope} aria-live="polite" aria-atomic="true">
      {children}
    </div>
  )
}
