import { useState } from 'react'
import { SKILL_GROUPS, SKILL_USES } from '../data.js'

const ALL = [].concat(SKILL_GROUPS.Languages, SKILL_GROUPS.Frameworks, SKILL_GROUPS.Tools)
const FILTERS = ['All', 'Languages', 'Frameworks', 'Tools']

export default function Skills({ onGoProject, onGoExp }) {
  const [filter, setFilter] = useState('All')
  const [skill, setSkill] = useState(null)

  const items = filter === 'All' ? ALL : SKILL_GROUPS[filter]
  const uses = skill ? SKILL_USES[skill] || [] : []

  const surprise = () => {
    setSkill(ALL[Math.floor(Math.random() * ALL.length)])
    setFilter('All')
  }

  return (
    <section id="skills" className="skills">
      <div className="wrap split section">
        <div className="label">04 / Skills</div>
        <div className="split-body stack-28">
          <div className="skills-bar">
            <div className="seg" role="tablist">
              {FILTERS.map((f) => (
                <button key={f} className={f === filter ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
            <button className="surprise" onClick={surprise}>Surprise me ↻</button>
          </div>

          <div className="skill-chips">
            {items.map((n) => (
              <button key={n} className={'skill lift' + (n === skill ? ' on' : '')} onClick={() => setSkill(n === skill ? null : n)}>
                {n}
              </button>
            ))}
          </div>

          <div className="spot">
            <div className="spot-l">
              <div className="spot-label">Skill spotlight</div>
              <div className="spot-title">{skill || 'Tap a skill'}</div>
            </div>
            <div className="spot-r">
              <div className="spot-note">
                {!skill
                  ? "Pick any chip above, or hit Surprise me, to see where I've used it."
                  : uses.length
                    ? "Where I've used it:"
                    : 'Part of my everyday toolbox.'}
              </div>
              <div className="spot-links">
                {uses.map(([label, kind, idx]) => (
                  <a
                    key={label}
                    className="spot-link"
                    href={kind === 'project' ? '#projects' : '#experience'}
                    onClick={() => (kind === 'project' ? onGoProject(idx) : idx !== null && onGoExp(idx))}
                  >
                    {label} <span className="arrow">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
