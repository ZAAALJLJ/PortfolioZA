import { useRef } from 'react'
import useScrollTicker from '../hooks/useScrollTicker.js'
import { TICKER_ITEMS } from '../data.js'

export default function Ticker() {
  const track = useRef(null)
  useScrollTicker(track)
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" ref={track}>
        {[0, 1].map((g) => (
          <div className="ticker-group" key={g}>
            {TICKER_ITEMS.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
