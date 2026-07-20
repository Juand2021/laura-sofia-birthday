import { useEffect, useState } from 'react'
import { config } from '../config'

const LETTER_TEXT = config.carta.contenido

export default function ScreenLetter({ onNext, onBack }) {
  const [opened, setOpened] = useState(false)
  const [displayed, setDisplayed] = useState('')
  const [typingDone, setTypingDone] = useState(false)

  useEffect(() => {
    if (!opened) return undefined

    let i = 0
    const interval = setInterval(() => {
      i += 1
      setDisplayed(LETTER_TEXT.slice(0, i))
      if (i >= LETTER_TEXT.length) {
        clearInterval(interval)
        setTypingDone(true)
      }
    }, 25)

    return () => clearInterval(interval)
  }, [opened])

  return (
    <section className={`screen screen-letter ${opened ? 'is-open' : ''}`}>
      <h2 className="screen-title">{config.carta.titulo}</h2>

      {!opened ? (
        <>
          <div className="envelope-wrap">
            <div className="envelope" aria-hidden="true">
              <div className="envelope-body" />
              <div className="envelope-flap" />
              <div className="envelope-heart">♥</div>
              <div className="envelope-play">
                <span className="play-triangle" />
              </div>
            </div>
          </div>

          <div className="btn-row">
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              Volver
            </button>
            <button
              type="button"
              className="btn btn-primary btn-pulse"
              onClick={() => setOpened(true)}
            >
              Abrirla
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="letter-paper">
            <div className="letter-paper-inner">
              <p className="letter-text">
                {displayed}
                {!typingDone && <span className="cursor-blink inline" />}
              </p>
            </div>
          </div>

          <button
            type="button"
            className={`btn btn-primary ${typingDone ? 'btn-visible' : 'btn-hidden'}`}
            onClick={onNext}
            disabled={!typingDone}
          >
            Continuar
          </button>
        </>
      )}
    </section>
  )
}
