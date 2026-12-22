import { useRef, type CSSProperties } from 'react'
import { useVisible } from './useVisible'

// Fixed anchors keep the initial HTML deterministic. The hero uses separate
// anchors to keep the learner's face, headlines and actions clear.
// x%, y%, size, horizontal drift, vertical drift, period, hero x%, hero y%
const particles = [
  [5, 24, 8, 22, 32, 16, 3, 18],
  [16, 45, 7, -26, -19, 20, 4, 60],
  [12, 8, 10, 30, 16, 18, 25, 6],
  [3, 60, 6, -6, -31, 13, 33, 87],
  [43, 40, 9, -26, 22, 22, 42, 28],
  [62, 88, 7, 28, -27, 15, 41, 67],
  [85, 10, 12, -22, 30, 24, 53, 12],
  [78, 51, 7, 36, -23, 12, 49, 44],
  [84, 31, 8, -32, -16, 19, 52, 79],
  [94, 73, 11, -24, -32, 17, 61, 89],
]

export function ParticleField({ paused = false }: { paused?: boolean }) {
  const field = useRef<HTMLDivElement>(null)
  const visible = useVisible(field)
  return (
    <div ref={field} className="particle-field" aria-hidden="true" data-active={visible && !paused}>
      {particles.map(([x, y, size, dx, dy, period, hx, hy], i) => (
        <span
          key={i}
          style={
            {
              '--x': x + '%',
              '--y': y + '%',
              '--size': size + 'px',
              '--dx': dx + 'px',
              '--dy': dy + 'px',
              '--hx': hx + '%',
              '--hy': hy + '%',
              animationDuration: period + 's',
              animationDelay: -(i * 3 + 2) + 's',
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
