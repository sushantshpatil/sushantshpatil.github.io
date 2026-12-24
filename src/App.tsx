import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Background } from './components/Background'
import { Career } from './components/Career'
import { Experience } from './components/Experience'
import { Sidebar } from './components/Sidebar'
import { roles, type Role } from './data'

export function App() {
  const [current, setCurrent] = useState<Role>(roles[0])
  const [skill, setSkill] = useState<string | null>(null)

  const readMore = (role: Role) => {
    // Clear the filter first so the role is on the page before we scroll to it.
    flushSync(() => setSkill(null))
    const el = document.getElementById(role.id)
    el?.scrollIntoView()
    el?.focus({ preventScroll: true })
  }

  return (
    <div className="page">
      <Sidebar />
      <main>
        <Career current={current} onSelect={setCurrent} onReadMore={readMore} />
        <Experience skill={skill} onSkill={setSkill} />
        <Background />
      </main>
    </div>
  )
}
