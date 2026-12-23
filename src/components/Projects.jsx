import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from '../data.js'

function Shot({ project }) {
  const images = project.images ?? [[project.image, 'screenshot']]
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  const [src, label] = images[index]
  const show = (i) => {
    setFailed(false)
    setIndex((i + images.length) % images.length)
  }
  return (
    <>
      <div className="shot-body" style={{ aspectRatio: project.ratio }}>
        {failed ? (
          <div className="shot-empty">Screenshot · {project.name}</div>
        ) : (
          <img src={src} alt={`${project.name}: ${label}`} onError={() => setFailed(true)} />
        )}
      </div>
      {images.length > 1 && (
        <div className="shot-nav">
          <button type="button" aria-label="Previous screenshot" onClick={() => show(index - 1)}>←</button>
          {images.map(([path, name], i) => (
            <button
              type="button"
              key={path}
              className={'shot-dot' + (i === index ? ' on' : '')}
              aria-label={name}
              aria-current={i === index}
              onClick={() => show(i)}
            />
          ))}
          <button type="button" aria-label="Next screenshot" onClick={() => show(index + 1)}>→</button>
        </div>
      )}
    </>
  )
}

export default function Projects({ selected, onSelect }) {
  // `selected` is the committed project; `tab` highlights instantly while the viewer fades.
  const [tab, setTab] = useState(selected)
  const [swapping, setSwapping] = useState(false)
  const timer = useRef(null)

  useEffect(() => setTab(selected), [selected])
  useEffect(() => () => clearTimeout(timer.current), [])

  const pick = (i) => {
    if (i === tab) return
    setTab(i)
    setSwapping(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      onSelect(i)
      setSwapping(false)
    }, 220)
  }

  const p = PROJECTS[selected]

  return (
    <section id="projects" className="dark">
      <div className="wrap section projects">
        <div className="projects-head">
          <div className="stack-16">
            <div className="label light">02 / Projects</div>
            <h2 className="h2 big">Things I've built</h2>
          </div>
          <div className="projects-note">Pick a project to see what I built.</div>
        </div>

        <div className="projects-body">
          <div className="tabs">
            {PROJECTS.map((x, i) => (
              <button key={x.slug} className={'tab' + (i === tab ? ' on' : '')} onClick={() => pick(i)}>
                <span className="tab-meta">{x.num} · {x.role}</span>
                <span className="tab-name">{x.name}</span>
              </button>
            ))}
          </div>

          <div className={'viewer' + (swapping ? ' swapping' : '')}>
            <div className="shot-wrap">
              <div className="shot-num" aria-hidden="true">{p.num}</div>
              <div className="shot-bg" />
              <div className={'shot-sticker' + (p.images ? ' top' : '')}>{p.roleFull}</div>
              <div className="shot-frame">
                <div className="shot-bar">
                  <i /><i /><i />
                  <span>{p.slug}</span>
                </div>
                <Shot key={p.slug} project={p} />
              </div>
            </div>
            <div className="stack-14 shot-info">
              <div className="light mono-13">{p.num} · Group project · {p.roleFull}</div>
              <h3 className="h3">{p.title}</h3>
              <p className="proj-desc">{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
              {p.live && (
                <a className="live-btn" href={p.live} target="_blank" rel="noopener noreferrer">
                  Visit live site ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}