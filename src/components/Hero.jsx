import { useEffect, useState } from 'react'
import { FACTS, ROLE_WORDS } from '../data.js'

export default function Hero() {
  const [idx, setIdx] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [fact, setFact] = useState(0)

  useEffect(() => {
    let swap
    const t = setInterval(() => {
      setLeaving(true)
      swap = setTimeout(() => {
        setIdx((i) => i + 1)
        setLeaving(false)
      }, 380)
    }, 3000)
    return () => {
      clearInterval(t)
      clearTimeout(swap)
    }
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <div className="eyebrow">BS Computer Science · Batangas State University · 2026</div>
        <h1 className="h1">
          Zyrach Adrian <span className="accent">Agres</span>
        </h1>
        <p className="role">
          Full-stack developer who builds{' '}
          <span className={'word' + (leaving ? ' leaving' : '')}>{ROLE_WORDS[idx % ROLE_WORDS.length]}</span>.
        </p>
        <p className="muted hero-blurb">
          Magna Cum Laude Computer Science graduate with hands-on experience in Laravel APIs, real-time apps and
          AI-integrated platforms, plus podium finishes in national programming and app development competitions.
        </p>
        <div className="hero-cta">
          <a className="cta" href="#projects">
            <span className="cta-a">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
                <path d="M3 10h13M11 4l6 6-6 6" />
              </svg>
            </span>
            <span className="cta-l">View my projects</span>
          </a>
        </div>
      </div>

      <div className="hero-photo">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="photo">
          <div className="photo-img">
            <img src="/images/zyrach.jpg" width="800" height="1200" alt="Portrait of Zyrach Adrian Agres" />
          </div>
          <div className="tag-hello float">Hello, world!</div>
          <button className="tag-fact" onClick={() => setFact((f) => f + 1)} aria-label="Show another highlight">
            {FACTS[fact % FACTS.length]}
            <span>click for the next one</span>
          </button>
        </div>
      </div>
    </section>
  )
}
