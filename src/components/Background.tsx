import { certifications, education, languages, leadership } from '../data'

export function Background() {
  return (
      <section id="background" className="background">
        <div>
          <h2>Leadership</h2>
          <ul>{leadership.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
        <div>
          <h2>Certifications</h2>
          {certifications.map((c) => (
            <div className="item" key={c.id}>
              <h3>{c.name}</h3>
              <p>{c.issuer}, issued {c.issued}</p>
              <p className="id">ID {c.id}</p>
            </div>
          ))}
        </div>
        <div>
          <h2>Education</h2>
          {education.map((e) => (
            <div className="item" key={e.name}>
              <h3>{e.name}</h3>
              <p>{e.school}, {e.year}</p>
            </div>
          ))}
          <h2 className="second">Languages</h2>
          <p className="languages">
            {languages.map((l) => (
              <span key={l.lang}><span lang={l.lang}>{l.label}</span>{l.english && <small> {l.english}</small>}</span>
            ))}
          </p>
        </div>
      </section>
  )
}
