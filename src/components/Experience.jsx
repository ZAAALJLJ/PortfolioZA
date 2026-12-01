import { EXPERIENCE_ROWS, EXPERIENCE_TAGS } from '../data.js'

export default function Experience({ open, onOpen }) {
  const step = open + 1
  return (
    <section id="experience" className="wrap split section">
      <div className="label">03 / Experience</div>
      <div className="split-body stack-28">
        <div className="exp-head">
          <h3 className="h3 exp-title">Backend Developer Intern</h3>
          <div className="mono-13 muted">June – July 2025</div>
        </div>
        <div className="exp-org">Center for Artificial Intelligence and Smart Technologies (CAIST) · Alangilan, Batangas</div>

        <div className="exp-progress">
          <div className="mono-12 muted exp-step">{open >= 0 ? step : 0} / 3</div>
          <div className="bar"><div style={{ width: `${(Math.max(step, 0) / 3) * 100}%` }} /></div>
        </div>

        <div className="acc">
          {EXPERIENCE_ROWS.map((r, i) => {
            const on = i === open
            return (
              <div className="acc-row" key={r.n}>
                <button className={'acc-btn' + (on ? ' on' : '')} aria-expanded={on} onClick={() => onOpen(on ? -1 : i)}>
                  <span className="acc-n">{r.n}</span>
                  <span className="acc-title">{r.title}</span>
                  <svg className="acc-plus" width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M10 3v14M3 10h14" />
                  </svg>
                </button>
                <div className={'acc-panel' + (on ? ' open' : '')}>
                  <div>
                    <div className="acc-body">{r.body}</div>
                  </div>
                </div>
              </div>
            )
          })}
          <div className="acc-end" />
        </div>

        <div className="chips">
          <span className="mono-12 muted chips-label">Tap a tool:</span>
          {EXPERIENCE_TAGS.map((label) => {
            const on = open >= 0 && EXPERIENCE_ROWS[open].tags.includes(label)
            return (
              <button
                key={label}
                className={'chip' + (on ? ' on' : '')}
                onClick={() => onOpen(EXPERIENCE_ROWS.findIndex((r) => r.tags.includes(label)))}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
