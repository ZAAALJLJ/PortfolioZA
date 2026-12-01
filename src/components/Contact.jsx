import { useEffect, useRef, useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from '../data.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch (e) {
      /* clipboard may be unavailable; still show feedback */
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer id="contact" className="dark">
      <div className="wrap contact">
        <div className="stack-20">
          <div className="sticker">05 / Contact</div>
          <h2 className="h2xl">
            Let's build something <span className="light">together.</span>
          </h2>
          <p className="contact-p">
            I've graduated and I'm open to opportunities, collaborations and good conversations about code.
          </p>
        </div>
        <div className="contact-btns">
          <a className="zc zc-p" href={`mailto:${EMAIL}`}>
            {EMAIL} <span className="zc-arr" aria-hidden="true">↗</span>
          </a>
          <button className={'zc zc-s zc-copy' + (copied ? ' done' : '')} onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy email'}
          </button>
          <a className="zc zc-s" href={GITHUB} target="_blank" rel="noreferrer">
            GitHub <span className="zc-arr" aria-hidden="true">↗</span>
          </a>
          <a className="zc zc-s" href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn <span className="zc-arr" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="foot">
          <span>© 2026 Zyrach Adrian A. Agres</span>
          <span>Sariaya, Quezon, Philippines</span>
        </div>
      </div>
    </footer>
  )
}
