import { person } from '../data'
import photo from '../assets/sushant.jpg'
import resume from '../assets/Sushant_Patil_Resume.pdf?url'

export function Sidebar() {
  return (
    <header className="sidebar">
      <div className="id-block">
        <img src={photo} width={220} height={289} alt="Portrait of Sushant Patil" />
        <div>
          <h1>{person.name}</h1>
          <p>{person.title}</p>
          <p className="soft">{person.location}</p>
        </div>
      </div>
      <nav aria-label="Main">
        <a href="#career">Career</a>
        <a href="#experience">Experience</a>
        <a href="#background">Background</a>
      </nav>
      <div className="contact">
        <a className="button" href={resume} download="Sushant_Patil_Resume.pdf">Download resume</a>
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <a href={person.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/sushantshpatil</a>
        {person.phone && <a href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a>}
      </div>
    </header>
  )
}
