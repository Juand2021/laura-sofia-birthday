import { useEffect, useState } from 'react'
import { config } from '../config'

const LINES = config.final.lineas
const CONFETTI_COUNT = 95
const HEART_COUNT = 20
const FIREWORK_COUNT = 7
const CELEBRATION_ICONS = [
  { icon: '✨', edge: 'top-left' },
  { icon: '⭐', edge: 'top-right' },
  { icon: '🎉', edge: 'top-left-2' },
  { icon: '🎊', edge: 'top-right-2' },
  { icon: '💖', edge: 'bottom-left' },
  { icon: '💕', edge: 'bottom-right' },
  { icon: '💫', edge: 'bottom-left-2' },
  { icon: '🌟', edge: 'bottom-right-2' },
]
const SPARKLE_RINGS = [
  { count: 8, radius: 90, size: 10, side: 'left' },
  { count: 10, radius: 115, size: 12, side: 'right' },
  { count: 8, radius: 85, size: 10, side: 'bottom' },
]

export default function ScreenFinal({ onBack }) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [showHearts, setShowHearts] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showUwu, setShowUwu] = useState(false)
  const allLinesDone = visibleLines >= LINES.length

  useEffect(() => {
    if (allLinesDone) {
      setShowHearts(true)
      setShowConfetti(true)
      const uwuTimer = setTimeout(() => setShowUwu(true), 900)
      return () => clearTimeout(uwuTimer)
    }

    const delay = LINES[visibleLines] === '' ? 400 : 700
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), delay)
    return () => clearTimeout(timer)
  }, [visibleLines])

  return (
    <section className="screen screen-final">
      <div className="final-bg-burst" aria-hidden="true">
        <div className="final-rainbow-ring" />
        <div className="final-rainbow-ring final-rainbow-ring--reverse" />
        <div className="final-color-blob final-color-blob--1" />
        <div className="final-color-blob final-color-blob--2" />
        <div className="final-color-blob final-color-blob--3" />
      </div>

      {showConfetti && (
        <>
          <div className="confetti-layer final-confetti-layer" aria-hidden="true">
            {Array.from({ length: CONFETTI_COUNT }).map((_, i) => (
              <span
                key={i}
                className={`final-confetti final-confetti--${i % 4}`}
                style={{ '--i': i }}
              />
            ))}
          </div>
          <div className="final-fireworks" aria-hidden="true">
            {Array.from({ length: FIREWORK_COUNT }).map((_, i) => (
              <span key={i} className="final-firework" style={{ '--f': i }} />
            ))}
          </div>
        </>
      )}

      {showHearts && (
        <div className="floating-hearts final-hearts" aria-hidden="true">
          {Array.from({ length: HEART_COUNT }).map((_, i) => (
            <span key={i} className="float-heart final-float-heart" style={{ '--i': i }}>
              ♥
            </span>
          ))}
        </div>
      )}

      <div className="final-glow" aria-hidden="true" />
      <div className="final-glow final-glow--2" aria-hidden="true" />

      <div className="final-celebration-icons" aria-hidden="true">
        {CELEBRATION_ICONS.map(({ icon, edge }) => (
          <span key={edge} className={`final-celebration-icon final-celebration-icon--${edge}`}>
            {icon}
          </span>
        ))}
      </div>

      <div className="final-sparkle-stage" aria-hidden="true">
        {SPARKLE_RINGS.map((ring) => (
          <div
            key={`${ring.side}-${ring.radius}`}
            className={`sparkle-ring final-sparkle-ring final-sparkle-ring--${ring.side}`}
            style={{ '--radius': `${ring.radius}px`, '--size': `${ring.size}px` }}
          >
            {Array.from({ length: ring.count }).map((_, i) => (
              <span key={i} className="final-sparkle" style={{ '--i': i, '--n': ring.count }} />
            ))}
          </div>
        ))}
      </div>

      <div className="final-message-card">
        <div className="final-message">
        {LINES.slice(0, visibleLines).map((line, i) =>
          line === '' ? (
            <br key={`br-${i}`} />
          ) : (
            <p
              key={line}
              className={`final-line ${i === visibleLines - 1 ? 'last-line' : ''}`}
            >
              {line}
            </p>
          ),
        )}
        </div>
      </div>

      {showUwu && (
        <p className="final-uwu" aria-label={config.final.uwu}>
          {config.final.uwu}
        </p>
      )}

      <button type="button" className="btn btn-secondary btn-small" onClick={onBack}>
        Volver
      </button>
    </section>
  )
}
