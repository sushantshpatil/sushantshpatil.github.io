import { roles, skillGroups } from '../data'
import { range } from '../dates'

interface Props {
  skill: string | null
  onSkill: (skill: string | null) => void
}

export function Experience({ skill, onSkill }: Props) {
  const shown = skill ? roles.filter((r) => r.skills.includes(skill)) : roles
  const employers = [...new Set(shown.map((r) => r.employer))]

  return (
    <section id="experience" className="experience">
      <div className="skills">
        <h2>Skills</h2>
        <p>Choose a skill to see where I used it.</p>
        {skillGroups.map((g) => (
          <div key={g.name} className="group" role="group" aria-label={g.name}>
            <h3>{g.name}</h3>
            <div>
              {g.skills.map((s) => (
                <button key={s} aria-pressed={s === skill} onClick={() => onSkill(s === skill ? null : s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="roles">
        <h2>Experience</h2>
        <p className="count" aria-live="polite">
          {skill ? `${skill}: ${shown.length} of ${roles.length} products.` : 'May 2018 to present, newest first.'}{' '}
          {skill && <button className="textlink" onClick={() => onSkill(null)}>Show all {roles.length}</button>}
        </p>
        {employers.map((e) => (
          <div key={e} className="employer">
            <h3>{e}</h3>
            {shown.filter((r) => r.employer === e).map((r) => (
              <article key={r.id} id={r.id} tabIndex={-1}>
                <p className="when">{range(r)}</p>
                <div>
                <h4>{r.product}</h4>
                <p className="title">{r.title}</p>
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
