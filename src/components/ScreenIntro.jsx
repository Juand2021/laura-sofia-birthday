import { useEffect, useState } from 'react'
import { config } from '../config'

const FULL_TEXT = config.intro.titulo
const CHAR_DELAY = 120

export default function ScreenIntro({ onNext }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i += 1
      setDisplayed(FULL_TEXT.slice(0, i))
      if (i >= FULL_TEXT.length) {
        clearInterval(interval)
        setDone(true)
        setTimeout(() => setShowButton(true), 600)
      }
    }, CHAR_DELAY)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="screen screen-intro">
      <div className="intro-decor" aria-hidden="true">
        <div className="intro-lights">
          <div className="intro-lights-wire" />
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="intro-light-bulb" style={{ '--i': i }} />
          ))}
        </div>
        <div className="intro-stars">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="intro-star" style={{ '--s': i }} />
          ))}
        </div>
      </div>

      <div className="intro-content">
        <div className="intro-avatar-stage">
          <div className="intro-glow-ring" />
          <div className="intro-sparkle-ring">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="intro-orbit-sparkle" style={{ '--i': i }} />
            ))}
          </div>
          <div className="intro-avatar-float">
            <div className="intro-avatar-wrap">
              <div className="intro-party-hat">
                <span className="party-hat-pom" />
                <span className="party-hat-cone" />
                <span className="party-hat-brim" />
              </div>
              <img
                src={config.intro.foto}
                alt={config.nombre}
                className="intro-avatar"
                onError={(e) => {
                  e.currentTarget.src = '/images/foto1.jpg.jpeg'
                }}
              />
            </div>
          </div>
        </div>

        <h1 className="typewriter-title" aria-label={FULL_TEXT}>
          <span>{displayed}</span>
          {!done && <span className="cursor-blink" aria-hidden="true" />}
        </h1>
        <p className="subtitle-name fade-in-delay">{config.nombre}</p>

        <div className={`play-hint ${done ? 'visible' : ''}`} aria-hidden="true">
          <span className="play-triangle" />
        </div>

        <button
          type="button"
          className={`btn btn-primary ${showButton ? 'btn-visible' : ''}`}
          onClick={onNext}
          disabled={!showButton}
        >
          Continuar
        </button>
      </div>
    </section>
  )
}
