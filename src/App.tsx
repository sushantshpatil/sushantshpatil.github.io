import { useState } from 'react'
import { flushSync } from 'react-dom'
import Box from '@mui/material/Box'
import { Background } from './components/Background'
import { Career } from './components/Career'
import { Experience } from './components/Experience'
import { Sidebar } from './components/Sidebar'
import { roles, type Role } from './data'

export function App() {
  const [current, setCurrent] = useState<Role>(roles[0])
  const [skill, setSkill] = useState<string | null>(null)

  const readMore = (role: Role) => {
    flushSync(() => setSkill(null))
    const el = document.getElementById(role.id)
    el?.scrollIntoView()
    el?.focus({ preventScroll: true })
  }

  return (
    <Box
      className="page"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '340px minmax(0, 1fr)' },
      }}
    >
      <Sidebar />
      <Box component="main" sx={{ p: { xs: '0 1.25rem', sm: '0 clamp(1.25rem, 5vw, 5rem)' }, maxWidth: 1120 }}>
        <Career current={current} onSelect={setCurrent} onReadMore={readMore} />
        <Experience skill={skill} onSkill={setSkill} />
        <Background />
      </Box>
    </Box>
  )
}
