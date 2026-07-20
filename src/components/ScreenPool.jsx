import { useCallback, useEffect, useState } from 'react'
import { config } from '../config'
import { CUE_MS, POOL_SHOTS, ROLL_MS } from '../poolShots'
import '../pool.css'

const BALLS = config.pool.bolas
const MESSAGE_MS = 4200

export default function ScreenPool({ onNext, onBack }) {
  const [started, setStarted] = useState(false)
  const [shotIndex, setShotIndex] = useState(-1)
  const [striking, setStriking] = useState(false)
  const [rolling, setRolling] = useState(false)
  const [message, setMessage] = useState(null)
  const [pocketed, setPocketed] = useState([])
  const [finished, setFinished] = useState(false)
  const [showVictory, setShowVictory] = useState(false)
  const [activePocket, setActivePocket] = useState(null)

  const activeBall = shotIndex >= 0 ? BALLS[shotIndex] : null
  const activeShot = activeBall ? POOL_SHOTS[activeBall.numero] : null
  const onTable = BALLS.filter((b) => !pocketed.includes(b.numero))

  const fireShot = useCallback((index) => {
    const ball = BALLS[index]
    const shot = POOL_SHOTS[ball.numero]

    setMessage(null)
    setShowVictory(false)
    setShotIndex(index)
    setActivePocket(null)
    setStriking(true)
    setRolling(false)

    setTimeout(() => {
      setStriking(false)
      setRolling(true)
      setActivePocket(shot.pocket)

      setTimeout(() => {
        setRolling(false)
        setPocketed((prev) => [...prev, ball.numero])

        if (ball.numero === 8) {
          setTimeout(() => {
            setShowVictory(true)
            setFinished(true)
          }, 500)
        } else {
          setMessage(ball.mensaje)
        }
      }, ROLL_MS)
    }, CUE_MS)
  }, [])

  useEffect(() => {
    if (!started || shotIndex >= 0) return undefined

    const timer = setTimeout(() => fireShot(0), 600)
    return () => clearTimeout(timer)
  }, [started, shotIndex, fireShot])

  const handleStart = () => setStarted(true)

  const handleNextShot = () => {
    if (rolling || striking || !message) return
    const next = shotIndex + 1
    if (next < BALLS.length) fireShot(next)
  }

  useEffect(() => {
    if (!message || finished || shotIndex >= BALLS.length - 1 || rolling || striking) {
      return undefined
    }

    const timer = setTimeout(() => {
      const next = shotIndex + 1
      if (next < BALLS.length) fireShot(next)
    }, MESSAGE_MS)

    return () => clearTimeout(timer)
  }, [message, finished, shotIndex, rolling, striking, fireShot])

  const pocketClass = (id) =>
    ['pool-pocket', `pool-pocket-${id}`, activePocket === id ? 'pool-pocket-sink' : '']
      .filter(Boolean)
      .join(' ')

  return (
    <section className="screen screen-pool">
      <h2 className="screen-title">{config.pool.titulo}</h2>
      <p className="pool-subtitle">{config.pool.subtitulo}</p>

      <div className="pool-table-wrap">
        <div className="pool-table">
          <div className="pool-rail" />
          <div className="pool-felt">
            <span className={pocketClass('tl')} />
            <span className={pocketClass('tr')} />
            <span className={pocketClass('bl')} />
            <span className={pocketClass('br')} />
            <span className={pocketClass('ml')} />
            <span className={pocketClass('mr')} />

            <div className="pool-spot" aria-hidden="true" />
            <div className="pool-head-string" aria-hidden="true" />

            {onTable.map((ball) => {
              const isActive = activeBall?.numero === ball.numero
              const isRolling = isActive && rolling
              const hidden = pocketed.includes(ball.numero) && !isRolling
              const pos = POOL_SHOTS[ball.numero].start

              return (
                <div
                  key={ball.numero}
                  style={
                    isRolling
                      ? undefined
                      : { top: `${pos.top}%`, left: `${pos.left}%` }
                  }
                  className={[
                    'pool-ball',
                    `pool-ball-${ball.color}`,
                    `pool-ball-num-${ball.numero}`,
                    isRolling ? 'pool-ball-rolling' : '',
                    hidden ? 'pool-ball-pocketed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-hidden={hidden}
                >
                  <span className="pool-ball-shine" aria-hidden="true" />
                  <span className="pool-ball-number">{ball.numero}</span>
                </div>
              )
            })}

            {striking && activeShot && (
              <div
                className="pool-cue-unit"
                style={{
                  top: `${activeShot.start.top}%`,
                  left: `${activeShot.start.left}%`,
                  '--cue-angle': `${activeShot.cueAngle}deg`,
                }}
                aria-hidden="true"
              >
                <span className="pool-aim-line" />
                <div className="pool-cue">
                  <span className="pool-cue-butt" />
                  <span className="pool-cue-wrap" />
                  <span className="pool-cue-shaft" />
                  <span className="pool-cue-ferrule" />
                  <span className="pool-cue-tip" />
                </div>
              </div>
            )}

            {rolling && activeBall && activeShot && (
              <span
                className="pool-ball-trail"
                style={{
                  top: `${activeShot.start.top}%`,
                  left: `${activeShot.start.left}%`,
                }}
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </div>

      {!started && (
        <button type="button" className="btn btn-primary btn-pulse" onClick={handleStart}>
          ¡A jugar!
        </button>
      )}

      {message && !showVictory && (
        <div
          className={`pool-message ${
            shotIndex === BALLS.length - 1 ? 'pool-message-final' : ''
          }`}
        >
          <span className="pool-message-ball">Bola {BALLS[shotIndex]?.numero}</span>
          <p>{message}</p>
        </div>
      )}

      <div className="btn-row pool-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Volver
        </button>
        {finished ? (
          <button type="button" className="btn btn-primary btn-visible" onClick={onNext}>
            Continuar
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNextShot}
            disabled={!message || rolling || striking || shotIndex >= BALLS.length - 1}
          >
            Siguiente
          </button>
        )}
      </div>

      {showVictory && (
        <div className="pool-victory-overlay" role="dialog" aria-labelledby="victory-title">
          <div className="pool-fireworks" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="pool-firework" style={{ '--i': i }} />
            ))}
          </div>

          <div className="pool-victory-modal">
            <p className="pool-victory-badge">GAME CLEAR</p>
            <h3 id="victory-title" className="pool-victory-title">
              {config.pool.victoria.titulo}
            </h3>
            <p className="pool-victory-subtitle">{config.pool.victoria.subtitulo}</p>
            <p className="pool-victory-desc">{config.pool.victoria.descripcion}</p>

            <div className="pool-victory-prizes">
              {config.pool.victoria.premios.map((premio, i) => (
                <figure
                  key={premio.src}
                  className="pool-victory-prize"
                  style={{ '--prize-i': i }}
                >
                  <img src={premio.src} alt={premio.alt} />
                  <figcaption>{premio.label}</figcaption>
                </figure>
              ))}
            </div>

            <button type="button" className="btn btn-primary btn-visible" onClick={onNext}>
              Continuar
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
