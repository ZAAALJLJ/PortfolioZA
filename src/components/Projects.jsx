import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from '../data.js'

function Shot({ project }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [project.slug])
  return (
    <div className="shot-body">
      {failed ? (
        <div className="shot-empty">Screenshot · {project.name}</div>
      ) : (
        <img
          src={project.image}
          alt={`${project.name} screenshot`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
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
              <div className="shot-sticker">{p.roleFull}</div>
              <div className="shot-frame">
                <div className="shot-bar">
                  <i /><i /><i />
                  <span>{p.slug}</span>
                </div>
                <Shot project={p} />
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
