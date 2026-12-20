
import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import './App.css'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'

import englishCV from './assets/Mashair_Jafer_CV_2026.pdf'
import finnishCV from './assets/Ansioluettelo_Mashair_Jafer.pdf'

import dayBackground from './assets/background-light.png'
import nightBackground from './assets/background-night.png'

import characterStand from './assets/character-stand.png'
import characterWalkLeft from './assets/character-walk-left.png'
import characterWalkRight from './assets/character-walk-right.png'
import characterRunLeft from './assets/character-run-left.png'
import characterRunRight from './assets/character-run-right.png'
import characterJump from './assets/character-jump.png'

function App() {
  const { t, i18n } = useTranslation()

  const GROUND_LEVEL = 35

  const [isNight, setIsNight] = useState(false)
  const [playerX, setPlayerX] = useState(
  window.innerWidth <= 600 ? 12 : window.innerWidth / 2 - 75
)

  const [playerY, setPlayerY] = useState(GROUND_LEVEL)
  const [isJumping, setIsJumping] = useState(false)
  const [direction, setDirection] = useState('right')
  const [movement, setMovement] = useState('idle')
  const [bouncingBrick, setBouncingBrick] = useState('')
  const [showAbout, setShowAbout] = useState(false)
  const [showSkills, setShowSkills] = useState(false)
  const [showProjects, setShowProjects] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [showCV, setShowCV] = useState(false)

  const [signOffset, setSignOffset] = useState({ x: 0, y: 0 })

  const mainRef = useRef(null)
const playerXRef = useRef(
  window.innerWidth <= 600 ? 12 : window.innerWidth / 2 - 75
)
const [showMobileHelp, setShowMobileHelp] = useState(false)
const startMobileMove = (key) => {
  keysPressed.current[key] = true
}

const stopMobileMove = (key) => {
  keysPressed.current[key] = false
}

const jumpMobile = () => {
  if (grounded.current) {
    velocityY.current = 18
    grounded.current = false
    setIsJumping(true)
  }
}
  const playerYRef = useRef(GROUND_LEVEL)
  const velocityY = useRef(0)
  const grounded = useRef(true)
  const keysPressed = useRef({})
  const dragStart = useRef(null)

  useEffect(() => {
    const GRAVITY = 0.55
    const JUMP_POWER = 14
 const PLAYER_WIDTH = 160
const PLAYER_HEIGHT = 255


    let animationFrame
    let previousTime = 0

    function handleKeyDown(event) {
      const key = event.key

      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '].includes(key)) {
        event.preventDefault()
      }

      keysPressed.current[key] = true

      if (key === 'ArrowLeft') setDirection('left')
      if (key === 'ArrowRight') setDirection('right')

      if (
        (key === 'ArrowUp' || key === ' ') &&
        !event.repeat &&
        grounded.current
      ) {
        velocityY.current = JUMP_POWER
        grounded.current = false
        setIsJumping(true)
      }
    }

    function handleKeyUp(event) {
      keysPressed.current[event.key] = false
    }

    function handleBlur() {
      keysPressed.current = {}
    }

    function animate(time) {
      const delta =
        previousTime === 0
          ? 1
          : Math.min((time - previousTime) / 16.67, 2)

      previousTime = time

      const main = mainRef.current

      if (main) {
        const keys = keysPressed.current
        const left = keys.ArrowLeft
        const right = keys.ArrowRight
        const running = keys.Shift === true

// Move left and right
if (left || right) {
  const directionValue = left && !right ? -1 : 1
  const speed = running ? 8 : 4

 const maxPlayerX =
  window.innerWidth <= 600
    ? main.clientWidth - 120
    : main.clientWidth - PLAYER_WIDTH

const nextX = Math.max(
  0,
  Math.min(
    maxPlayerX,
    playerXRef.current + directionValue * speed * delta
  )
)

  const sign = main.querySelector('.controls-sign')

  if (sign && window.innerWidth > 600) {
    const signRect = sign.getBoundingClientRect()
    const mainRect = main.getBoundingClientRect()

    const signLeft = signRect.left - mainRect.left
    const signRight = signRect.right - mainRect.left
    const signTop = signRect.top - mainRect.top
    const signBottom = signRect.bottom - mainRect.top

    const playerTop =
      main.clientHeight - PLAYER_HEIGHT - playerYRef.current

    const playerBottom = playerTop + PLAYER_HEIGHT

    const overlapsVertically =
      playerBottom > signTop && playerTop < signBottom

    const CHARACTER_COLLISION_LEFT = 65
const CHARACTER_COLLISION_RIGHT = 115
    const nextPlayerLeft = nextX + CHARACTER_COLLISION_LEFT
    const nextPlayerRight = nextX + CHARACTER_COLLISION_RIGHT

    const overlapsHorizontally =
      nextPlayerRight > signLeft &&
      nextPlayerLeft < signRight

    if (overlapsVertically && overlapsHorizontally) {
      if (directionValue > 0) {
        playerXRef.current = signLeft - CHARACTER_COLLISION_RIGHT
      } else {
        playerXRef.current = signRight - CHARACTER_COLLISION_LEFT
      }
    } else {
      playerXRef.current = nextX
    }
  } else {
    playerXRef.current = nextX
  }

  setDirection(directionValue < 0 ? 'left' : 'right')
  setMovement(running ? 'run' : 'walk')
} else {
  setMovement('idle')
}


        // Apply gravity
        const previousY = playerYRef.current

        if (!grounded.current) {
          velocityY.current -= GRAVITY * delta

          playerYRef.current = Math.max(
            GROUND_LEVEL,
            playerYRef.current + velocityY.current * delta
          )
        }

        const mainRect = main.getBoundingClientRect()
        const playerLeft = playerXRef.current
        const playerRight = playerLeft + PLAYER_WIDTH

        const playerTop =
          main.clientHeight - PLAYER_HEIGHT - playerYRef.current

        const previousTop =
          main.clientHeight - PLAYER_HEIGHT - previousY

        const playerBottom = playerTop + PLAYER_HEIGHT
        const previousBottom = previousTop + PLAYER_HEIGHT

        // Detect question-block hits from underneath
        if (velocityY.current > 0) {
          const blocks = main.querySelectorAll('.question-block')

          for (const block of blocks) {
            const rect = block.getBoundingClientRect()
            const blockLeft = rect.left - mainRect.left
            const blockRight = rect.right - mainRect.left
            const blockBottom = rect.bottom - mainRect.top
            const blockTop = rect.top - mainRect.top

           const isMobile = window.innerWidth <= 600

const overlapsHorizontally = isMobile
  ? playerLeft + 20 < blockRight &&
    playerLeft + 100 > blockLeft
  : playerRight - 35 > blockLeft &&
    playerLeft + 35 < blockRight

            const hitsUnderside =
  previousTop >= blockBottom - 20 &&
  playerTop <= blockBottom &&
  playerBottom > blockTop
            if (overlapsHorizontally && hitsUnderside) {
              // Stop the character passing through the brick
              playerYRef.current =
                main.clientHeight - PLAYER_HEIGHT - blockBottom

              velocityY.current = 0

              setBouncingBrick(block.dataset.block || 'block')

              if (block.dataset.block === 'about') {
                setShowAbout(true)
              }

              if (block.dataset.block === 'skills') {
                setShowSkills(true)
              }

              if (block.dataset.block === 'projects') {
                setShowProjects(true)
              }

              if (block.dataset.block === 'contact') {
                setShowContact(true)
              }

              window.setTimeout(() => {
                setBouncingBrick('')
              }, 250)

              break
            }
          }
        }

        // Land on grass platforms when falling
        if (velocityY.current <= 0 && !grounded.current) {
          const platforms = main.querySelectorAll('.grass-platform')

          for (const platform of platforms) {
            const rect = platform.getBoundingClientRect()
            const platformLeft = rect.left - mainRect.left
            const platformRight = rect.right - mainRect.left
            const platformTop = rect.top - mainRect.top

            const overlapsHorizontally =
              playerRight - 25 > platformLeft &&
              playerLeft + 25 < platformRight

            const crossedPlatform =
              previousBottom <= platformTop + 8 &&
              playerBottom >= platformTop

            if (overlapsHorizontally && crossedPlatform) {
              playerYRef.current = Math.max(
                GROUND_LEVEL,
                main.clientHeight - PLAYER_HEIGHT - platformTop
              )

              velocityY.current = 0
              grounded.current = true
              break
            }
          }
        }

        // Ground level
        if (playerYRef.current <= GROUND_LEVEL) {
          playerYRef.current = GROUND_LEVEL
          velocityY.current = 0
          grounded.current = true
        }

        setPlayerX(playerXRef.current)
        setPlayerY(playerYRef.current)
        setIsJumping(!grounded.current)
      }

      animationFrame = requestAnimationFrame(animate)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)

    animationFrame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  const openSection = (section) => {
  if (section === 'about') setShowAbout(true)
  if (section === 'skills') setShowSkills(true)
  if (section === 'projects') setShowProjects(true)
  if (section === 'contact') setShowContact(true)
}

  const currentBackground = isNight
    ? nightBackground
    : dayBackground

  let currentCharacter = characterStand

  if (isJumping) {
    currentCharacter = characterJump
  } else if (movement === 'run') {
    currentCharacter =
      direction === 'left' ? characterRunLeft : characterRunRight
  } else if (movement === 'walk') {
    currentCharacter =
      direction === 'left' ? characterWalkLeft : characterWalkRight
  }

  return (
    <main
      ref={mainRef}
      className={`portfolio-background ${isNight ? 'night-mode' : ''}`}
      style={{ backgroundImage: `url(${currentBackground})` }}
      tabIndex={0}
    >
      {/* Language switch */}
     <div className="language-toggle">
  <button
    className={i18n.language === 'en' ? 'active' : ''}
    onClick={() => i18n.changeLanguage('en')}
  >
    ENG
  </button>

  <button
    className={i18n.language === 'fi' ? 'active' : ''}
    onClick={() => i18n.changeLanguage('fi')}
  >
    FI
  </button>
</div>

      {/* Theme toggle */}
      <button
        className="theme-toggle"
        onClick={() => setIsNight((night) => !night)}
        aria-label="Toggle day and night mode"
      >
        {isNight ? t('theme.day') : t('theme.night')}
      </button>

      {/* Social links */}
      <div className="social-bar">
        <a
          href="https://github.com/Mishomoon"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="social-link"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 19c-4.5 1.4-4.5-2.5-6.3-3m12.6 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-4 1.4a13.7 13.7 0 0 0-7.3 0C5 1.1 3.8 1.5 3.8 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" />
          </svg>
        </a>

        <button
  className="social-link cv-social-link"
  onClick={() => setShowCV(true)}
  aria-label="View CV"
  title="My CV"
>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 2.5h8l4 4V21H6z" />
    <path d="M14 2.5V7h4M9 12h6M9 16h6" />
  </svg>
</button>

        <a
          href="mailto:mashairjafer3@gmail.com"
          aria-label="Email"
          className="social-link"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="1" />
            <path d="m3 7 9 7 9-7" />
          </svg>
        </a>

        <a
          href="https://www.linkedin.com/in/mashair-jafer-9097232aa/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="social-link"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
          </svg>
        </a>
      </div>
      {showCV && (
  <div className="cv-overlay">
    <div className="cv-window">
      <button
        className="cv-close"
        onClick={() => setShowCV(false)}
        aria-label="Close CV selection"
      >
        X
      </button>

      <h2>♡ MY CV ♡</h2>
      <p>Choose your preferred language</p>

      <div className="cv-options">
        <a href={englishCV} target="_blank" rel="noreferrer">
          ENG CV
        </a>

        <a href={finnishCV} target="_blank" rel="noreferrer">
          FI CV
        </a>
      </div>
    </div>
  </div>
)}

      {/* Floating question blocks */}
      <div className="world-sections">
        <div className="world-item world-about">
          <div className="world-label">{t('nav.about')}</div>
          <div
  className={`question-block ${bouncingBrick === 'about' ? 'brick-bounce' : ''}`}
  data-block="about"
  onClick={() => openSection('about')}
  role="button"
  tabIndex={0}
>
  ?
</div>
          <div className="grass-platform" />
        </div>

        <div className="world-item world-skills">
          <div className="world-label">{t('nav.skills')}</div>
         <div
  className={`question-block ${bouncingBrick === 'skills' ? 'brick-bounce' : ''}`}
  data-block="skills"
  onClick={() => openSection('skills')}
  role="button"
  tabIndex={0}
>
  ?
</div>
          <div className="grass-platform" />
        </div>

        <div className="world-item world-projects">
          <div className="world-label">{t('nav.projects')}</div>
         <div
  className={`question-block ${bouncingBrick === 'projects' ? 'brick-bounce' : ''}`}
  data-block="projects"
  onClick={() => openSection('projects')}
  role="button"
  tabIndex={0}
>
  ?
</div>
          <div className="grass-platform" />
        </div>

        <div className="world-item world-contact">
          <div className="world-label">{t('nav.contact')}</div>
         <div
  className={`question-block ${bouncingBrick === 'contact' ? 'brick-bounce' : ''}`}
  data-block="contact"
  onClick={() => openSection('contact')}
  role="button"
  tabIndex={0}
>
  ?
</div>
          <div className="grass-platform" />
        </div>
      </div>

      {/* Draggable instruction sign */}
      <section
        className="controls-sign"
        style={{
          transform: `translate(${signOffset.x}px, ${signOffset.y}px)`,
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)

          dragStart.current = {
            mouseX: event.clientX,
            mouseY: event.clientY,
            startX: signOffset.x,
            startY: signOffset.y,
          }
        }}
        onPointerMove={(event) => {
          if (!dragStart.current) return

          setSignOffset({
            x:
              dragStart.current.startX +
              event.clientX -
              dragStart.current.mouseX,
            y:
              dragStart.current.startY +
              event.clientY -
              dragStart.current.mouseY,
          })
        }}
        onPointerUp={() => {
          dragStart.current = null
        }}
        onPointerCancel={() => {
          dragStart.current = null
        }}
      >
        <div className="sign-content">
          <div className="sign-row">
            <span className="key-pair">
              <span className="key">←</span>
              <span className="key">→</span>
            </span>
            <span>{t('controls.move')}</span>
          </div>

          <div className="sign-row">
            <span className="key">↑</span>
            <span>{t('controls.jump')}</span>
          </div>

          <div className="sign-row">
            <span className="key">?</span>
            <span>
              {t('controls.hitBlocks')}
              <br />
              {t('controls.explore')}
            </span>
          </div>
        </div>
      </section>

      {/* Mobile help button */}
      <div className="mobile-help">
        <button
          className="mobile-help-button"
          onClick={() => setShowMobileHelp((previous) => !previous)}
          aria-label="Toggle game instructions"
        >
          ?
        </button>

        {showMobileHelp && (
          <div className="mobile-help-panel">
            <p>← → Move</p>
            <p>↑ Jump</p>
            <p>? Hit blocks to explore!</p>
          </div>
        )}
      </div>
     {/* Mobile game controls */}
<div className="mobile-game-controls">

  <button
    className="mobile-help-button"
    onClick={() => setShowMobileHelp((previous) => !previous)}
    aria-label="Toggle game instructions"
  >
    ?
  </button>

  {showMobileHelp && (
    <div className="mobile-help-panel">
      <p>← Move left</p>
      <p>↑ Jump</p>
      <p>→ Move right</p>
    </div>
  )}

  <button
    aria-label="Move left"
    onPointerDown={() => startMobileMove('ArrowLeft')}
    onPointerUp={() => stopMobileMove('ArrowLeft')}
    onPointerLeave={() => stopMobileMove('ArrowLeft')}
    onPointerCancel={() => stopMobileMove('ArrowLeft')}
  >
    ←
  </button>

  <button
    aria-label="Jump"
    onPointerDown={jumpMobile}
  >
    ↑
  </button>

  <button
    aria-label="Move right"
    onPointerDown={() => startMobileMove('ArrowRight')}
    onPointerUp={() => stopMobileMove('ArrowRight')}
    onPointerLeave={() => stopMobileMove('ArrowRight')}
    onPointerCancel={() => stopMobileMove('ArrowRight')}
  >
    →
  </button>

</div>


      {/* Navigation */}
      <nav className="game-nav" aria-label="Main navigation">
        <button
          className="nav-button nav-home"
          onClick={() => {
            setShowAbout(false)
            setShowSkills(false)
            setShowProjects(false)
            setShowContact(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span>⌂</span> {t('nav.home')}
        </button>

        <button
          className="nav-button"
          onClick={() => setShowAbout(true)}
        >
          <span>♟</span> {t('nav.about')}
        </button>

        <button
          className="nav-button"
          onClick={() => setShowSkills(true)}
        >
          <span>★</span> {t('nav.skills')}
        </button>

        <button
          className="nav-button"
          onClick={() => setShowProjects(true)}
        >
          <span>▣</span> {t('nav.projects')}
        </button>

        <button
          className="nav-button"
          onClick={() => setShowContact(true)}
        >
          <span>✉</span> {t('nav.contact')}
        </button>
      </nav>

      {/* Welcome card */}
      <section className="welcome-card">
        <h1>
          {t('welcome.title')}
          <br />
          <span className="glitch-text">{t('welcome.portfolio')}</span>
        </h1>

        <p>
          {t('welcome.description')}
          <span className="welcome-heart"> ♥</span>
        </p>
      </section>

      {/* Character */}
      <img
        src={currentCharacter}
        alt="My pixel character"
        className="player"
        style={{
          left: `${playerX}px`,
          bottom: `${playerY}px`,
        }}
        draggable="false"
      />

      {showAbout && (
        <div className="about-overlay">
          <About onClose={() => setShowAbout(false)} />
        </div>
      )}

      {showSkills && (
        <div className="about-overlay">
          <Skills onClose={() => setShowSkills(false)} />
        </div>
      )}

      {showProjects && (
        <div className="about-overlay">
          <Projects onClose={() => setShowProjects(false)} />
        </div>
      )}

      {showContact && (
        <div className="about-overlay">
          <Contact onClose={() => setShowContact(false)} />
        </div>
      )}
    </main>
  )
}

export default App
