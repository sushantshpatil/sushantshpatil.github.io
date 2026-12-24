import { person, roles, type Role } from '../data'
import { months, range } from '../dates'

interface Props {
  current: Role
  onSelect: (role: Role) => void
  onReadMore: (role: Role) => void
}

const oldestFirst = [...roles].reverse()

export function Career({ current, onSelect, onReadMore }: Props) {
  return (
    <section id="career" className="career">
      <p className="intro">{person.intro}</p>

      <div className="strip" role="group" aria-label="Products, oldest to newest">
        {oldestFirst.map((r) => (
          <button
            key={r.id}
            aria-pressed={r.id === current.id}
            aria-label={`${r.product}, ${range(r)}`}
            title={r.product}
            onClick={() => onSelect(r)}
            style={{ flexGrow: months(r) }}
          >
            <span>{r.product}</span>
          </button>
        ))}
      </div>
      <div className="strip-note">
        <span>2018</span>
        <span>Nine products, oldest to newest. Select one.</span>
        <span>Today</span>
      </div>

      <div className="now" aria-live="polite">
        <h2>{current.product}</h2>
        <p className="when">{current.title}, {range(current)}</p>
        <p>{current.summary}</p>
        <button className="textlink" onClick={() => onReadMore(current)}>Read the full role</button>
      </div>
    </section>
  )
}
