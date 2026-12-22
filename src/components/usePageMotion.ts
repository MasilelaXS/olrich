import { useEffect, type RefObject } from 'react'
import { useAnimate } from 'motion/react-mini'

// The server renders readable content. Motion starts once, on entry, without hiding links off-screen.
export function usePageMotion(root: RefObject<HTMLElement | null>, path: string) {
  const [, animate] = useAnimate()
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pending = new Set<ReturnType<typeof animate>>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          if (
            preference.matches ||
            !(target instanceof HTMLElement) ||
            !target.parentElement ||
            target.matches(':focus-within')
          )
            continue
          const item = animate(
            target,
            {
              opacity: [0.22, 1],
              transform: ['translateY(20px)', 'translateY(0)'],
            },
            {
              duration: 0.52,
              delay: target.matches('.card, .school, .steps li')
                ? Math.min(2, Array.from(target.parentElement.children).indexOf(target)) * 0.06
                : 0,
              ease: [0.16, 1, 0.3, 1],
            },
          )
          pending.add(item)
          item.then(() => pending.delete(item))
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    root.current
      .querySelectorAll(
        '.section-head, .school, .card, .intro img, .intro-copy, .steps li, .split > *, .principles .wrap > div, .dates > div, .overview > *, .contact-grid > *, .value-explorer, .pad > .display',
      )
      .forEach((node) => observer.observe(node))
    const finish = () => {
      for (const animation of pending) animation.complete()
      pending.clear()
    }
    preference.addEventListener('change', finish)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', finish)
      finish()
    }
  }, [root, path, animate])
}
