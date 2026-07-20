import { useCallback, useEffect, useState } from 'react'
import { config } from '../config'
import '../cake.css'

const CANDLE_COUNT = 5
const COUNTDOWN_SEC = 5

export default function ScreenCake({ onNext, onBack }) {
  const [phase, setPhase] = useState('idle')
  const [litCount, setLitCount] = useState(0)
  const [countdown, setCountdown] = useState(COUNTDOWN_SEC)
  const [blown, setBlown] = useState(false)
  const [blowing, setBlowing] = useState(false)

  const { pastel } = config
  const isBright = phase === 'countdown' || phase === 'blown' || phase === 'done'
  const showFlames = litCount > 0 && !blown

  const lightCandles = useCallback(() => {
    if (phase !== 'idle') return
    setPhase('lighting')

    let count = 0
    const interval = setInterval(() => {
      count += 1
      setLitCount(count)
      if (count >= CANDLE_COUNT) {
        clearInterval(interval)
        setTimeout(() => setPhase('countdown'), 700)
      }
    }, 380)
  }, [phase])

  useEffect(() => {
    if (phase !== 'countdown') return undefined

    setCountdown(COUNTDOWN_SEC)
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setBlowing(true)
          setTimeout(() => {
            setBlown(true)
            setPhase('blown')
          }, 450)
          setTimeout(() => setPhase('done'), 3200)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [phase])

  return (
    <section
      className={`screen screen-cake ${isBright ? 'screen-cake-bright' : ''} ${
        blown ? 'screen-cake-blown' : ''
      } ${blowing ? 'screen-cake-blowing' : ''}`}
    >
      <div className="cake-stars" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="cake-star" style={{ '--s': i }} />
        ))}
      </div>

      <div className="cake-room-glow" aria-hidden="true" />

      <h2 className="screen-title cake-title">{pastel.titulo}</h2>

      {phase === 'idle' && (
        <p className="cake-hint cake-hint-pulse">{pastel.encender}</p>
      )}

      {phase === 'countdown' && countdown > 0 && (
        <div className="cake-countdown-wrap">
          <p className="cake-countdown-label">{pastel.sopla}</p>
          <span className="cake-countdown-number" key={countdown}>
            {countdown}
          </span>
        </div>
      )}

      {(phase === 'blown' || phase === 'done') && (
        <p className="cake-wish-message">{pastel.deseo}</p>
      )}

      <button
        type="button"
        className={`cake-scene ${phase === 'idle' ? 'cake-scene-tappable' : ''}`}
        onClick={lightCandles}
        disabled={phase !== 'idle'}
        aria-label={pastel.encender}
      >
        <div className={`birthday-cake ${blowing ? 'birthday-cake-wobble' : ''}`}>
          <div className="cake-candles" aria-hidden="true">
            {Array.from({ length: CANDLE_COUNT }).map((_, i) => (
              <div
                key={i}
                className={[
                  'cake-candle',
                  i < litCount ? 'cake-candle-lit' : '',
                  blowing ? 'cake-candle-flicker' : '',
                  blown ? 'cake-candle-out' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ '--candle-i': i }}
              >
                <span className="candle-glow" />
                <span className="candle-flame">
                  <span className="candle-flame-core" />
                </span>
                <span className="candle-stick" />
                {[0, 1, 2].map((s) => (
                  <span key={s} className="candle-smoke" style={{ '--smoke-i': s }} />
                ))}
              </div>
            ))}
          </div>

          <div className="cake-tier cake-tier-top">
            <div className="cake-frosting-top">
              <span className="frosting-dollop frosting-dollop-1" />
              <span className="frosting-dollop frosting-dollop-2" />
              <span className="frosting-dollop frosting-dollop-3" />
              <span className="frosting-dollop frosting-dollop-4" />
              <span className="frosting-dollop frosting-dollop-5" />
            </div>
            <div className="cake-drip cake-drip-1" />
            <div className="cake-drip cake-drip-2" />
            <div className="cake-drip cake-drip-3" />
            <div className="cake-berry cake-berry-1" />
            <div className="cake-berry cake-berry-2" />
          </div>

          <div className="cake-tier cake-tier-bottom">
            <div className="cake-side-frosting" />
            {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => (
              <span key={id} className={`cake-sprinkle cake-sprinkle-${id}`} />
            ))}
          </div>

          <div className="cake-plate">
            <div className="cake-plate-inner" />
          </div>
        </div>

        {blowing && (
          <>
            <div className="cake-wind" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="wind-streak" style={{ '--w': i }} />
              ))}
            </div>
            <div className="cake-blow-sparkles" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="blow-sparkle" style={{ '--sp': i }} />
              ))}
            </div>
          </>
        )}
      </button>

      {showFlames && (
        <div className="cake-light-rays" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="light-ray" style={{ '--r': i }} />
          ))}
        </div>
      )}

      <div className="btn-row cake-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Volver
        </button>
        {phase === 'done' ? (
          <button type="button" className="btn btn-primary btn-visible" onClick={onNext}>
            Continuar
          </button>
        ) : (
          <button type="button" className="btn btn-primary" disabled>
            Continuar
          </button>
        )}
      </div>
    </section>
  )
}
