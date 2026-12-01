import { ACHIEVEMENTS } from '../data.js'

export default function Achievements() {
  return (
    <div className="achievements">
      <div className="wrap ach-grid">
        {ACHIEVEMENTS.map(([title, sub]) => (
          <div className="ach" key={title}>
            <div className="ach-title">{title}</div>
            <div className="ach-sub">{sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
