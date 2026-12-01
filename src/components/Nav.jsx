import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS } from '../data.js'

export default function Nav() {
  const [stuck, setStuck] = useState(false)
  const progress = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      // hysteresis so it doesn't flicker around the threshold
      setStuck((s) => (s ? y >= 20 : y > 60))
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current && max > 0) {
        progress.current.style.transform = `scaleX(${Math.min(Math.max(y / max, 0), 1)})`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className={'nav-wrap' + (stuck ? ' stuck' : '')}>
      <nav className="nav-bar" aria-label="Main">
        <a className="nav-logo" href="#top" aria-label="Back to top">
          ZA<span className="accent">.</span>
        </a>
        <div className="nav-links">
          {NAV_LINKS.map(([label, href]) => (
            <a key={href} className="nav-link" href={href}>
              <span>{label}</span>
              <span aria-hidden="true">{label}</span>
            </a>
          ))}
          <a className="nav-btn" href="#contact">
            Contact me<span className="nav-arr" aria-hidden="true">&nbsp;→</span>
          </a>
        </div>
        <span className="nav-prog" ref={progress} aria-hidden="true" />
      </nav>
    </header>
  )
}
