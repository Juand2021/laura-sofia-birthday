import { useState } from 'react'
import ScreenIntro from './components/ScreenIntro'
import ScreenLetter from './components/ScreenLetter'
import ScreenGallery from './components/ScreenGallery'
import ScreenPool from './components/ScreenPool'
import ScreenCake from './components/ScreenCake'
import ScreenFinal from './components/ScreenFinal'
import { config } from './config'
import './App.css'

const SCREENS = ['intro', 'letter', 'gallery-her', 'pool', 'gallery-us', 'cake', 'final']

export default function App() {
  const [screen, setScreen] = useState(0)
  const [direction, setDirection] = useState('forward')

  const goTo = (index) => {
    setDirection(index > screen ? 'forward' : 'back')
    setScreen(index)
  }

  const next = () => goTo(Math.min(screen + 1, SCREENS.length - 1))
  const back = () => goTo(Math.max(screen - 1, 0))

  const renderScreen = () => {
    switch (SCREENS[screen]) {
      case 'intro':
        return <ScreenIntro onNext={next} />
      case 'letter':
        return <ScreenLetter onNext={next} onBack={back} />
      case 'gallery-her':
        return (
          <ScreenGallery
            gallery={config.galeriaElla}
            onNext={next}
            onBack={back}
          />
        )
      case 'pool':
        return <ScreenPool onNext={next} onBack={back} />
      case 'gallery-us':
        return (
          <ScreenGallery
            gallery={config.galeria}
            onNext={next}
            onBack={back}
          />
        )
      case 'cake':
        return <ScreenCake onNext={next} onBack={back} />
      case 'final':
        return <ScreenFinal onBack={back} />
      default:
        return null
    }
  }

  return (
    <div className="app">
      <div className="bg-particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="particle" style={{ '--i': i }} />
        ))}
      </div>
      <main
        key={screen}
        className={`screen-wrapper screen-${direction}`}
      >
        {renderScreen()}
      </main>
    </div>
  )
}
