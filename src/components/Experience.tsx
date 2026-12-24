import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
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
    <Box component="section" id="experience" sx={{ pt: 4.5 }}>
      <Paper
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          p: { xs: '1.8rem 1.25rem', sm: '1.8rem 2rem' },
          mx: { xs: '-1.25rem', sm: 0 },
          borderRadius: 1,
        }}
      >
        <Typography variant="h2">Skills</Typography>
        <Typography variant="body2" sx={{ mt: 0.3 }}>Choose a skill to see where I used it.</Typography>
        {skillGroups.map((g) => (
          <Box
            key={g.name}
            role="group"
            aria-label={g.name}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '10rem minmax(0, 1fr)' },
              gap: '0.4rem 1rem',
              mt: 1,
              alignItems: 'baseline',
            }}
          >
            <Typography variant="h3">{g.name}</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.4 }}>
              {g.skills.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  variant={s === skill ? 'filled' : 'outlined'}
                  onClick={() => onSkill(s === skill ? null : s)}
                  aria-pressed={s === skill}
                  sx={{
                    bgcolor: s === skill ? 'primary.main' : '#fff',
                    color: s === skill ? '#fff' : 'text.primary',
                    borderColor: s === skill ? 'primary.main' : '#7d95a0',
                    '&:hover': {
                      borderColor: 'primary.main',
                      color: s === skill ? '#fff' : 'primary.main',
                      bgcolor: s === skill ? 'primary.main' : '#fff',
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Paper>

      <Box sx={{ pt: 4.5 }}>
        <Typography variant="h2">Experience</Typography>
        <Typography variant="body2" aria-live="polite" sx={{ mt: 0.3 }}>
          {skill ? `${skill}: ${shown.length} of ${roles.length} products. ` : 'May 2018 to present, newest first. '}
          {skill && (
            <Button size="small" onClick={() => onSkill(null)} sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '0.2em', p: 0, minWidth: 0, '&:hover': { bgcolor: 'transparent' } }}>
              Show all {roles.length}
            </Button>
          )}
        </Typography>

        {employers.map((e) => (
          <Box key={e} sx={{ mt: 2.5 }}>
            <Typography variant="h3" sx={{ bgcolor: 'secondary.main', color: '#fff', p: '0.5rem 1rem 0.35rem' }}>{e}</Typography>
            {shown.filter((r) => r.employer === e).map((r) => (
              <Box
                key={r.id}
                component="article"
                id={r.id}
                tabIndex={-1}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '10rem minmax(0, 1fr)' },
                  gap: { xs: '0.2rem 0', sm: '0.2rem 1.5rem' },
                  py: 2,
                  scrollMarginTop: '0.5rem',
                }}
              >
                <Typography variant="body2">{range(r)}</Typography>
                <div>
                  <Typography variant="h4">{r.product}</Typography>
                  <Typography sx={{ color: 'primary.main', fontWeight: 600 }}>{r.title}</Typography>
                  <Box component="ul" sx={{ mt: 0.75, pl: '1.1rem', maxWidth: '40rem' }}>
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                    {r.skills.map((s) => (
                      <Chip key={s} label={s} size="small" variant="outlined" sx={{ borderColor: '#7d95a0', fontSize: '0.82rem', height: 24 }} />
                    ))}
                  </Box>
                </div>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
