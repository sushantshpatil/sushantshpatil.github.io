import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import SchoolIcon from '@mui/icons-material/School'
import VerifiedIcon from '@mui/icons-material/Verified'
import GroupsIcon from '@mui/icons-material/Groups'
import TranslateIcon from '@mui/icons-material/Translate'
import { certifications, education, languages, leadership } from '../data'

export function Background() {
  return (
    <Box
      component="section"
      id="background"
      sx={{
        display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 3, py: '4rem 5rem',
        '@media (max-width: 960px)': { gridTemplateColumns: '1fr' },
      }}
    >
      <Card variant="outlined" sx={{ borderColor: 'divider', borderRadius: 1 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <GroupsIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h2" sx={{ fontSize: '1.6rem' }}>Leadership</Typography>
          </Box>
          <Box component="ul" sx={{ pl: '1.1rem' }}>
            {leadership.map((l) => <li key={l}>{l}</li>)}
          </Box>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderColor: 'divider', borderRadius: 1 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <VerifiedIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h2" sx={{ fontSize: '1.6rem' }}>Certifications</Typography>
          </Box>
          {certifications.map((c) => (
            <Box key={c.id} sx={{ '& + &': { mt: 1.2 } }}>
              <Typography variant="h3">{c.name}</Typography>
              <Typography variant="body2">{c.issuer}, issued {c.issued}</Typography>
              <Typography variant="body2" sx={{ fontSize: '0.85rem', overflowWrap: 'anywhere' }}>ID {c.id}</Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderColor: 'divider', borderRadius: 1 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <SchoolIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h2" sx={{ fontSize: '1.6rem' }}>Education</Typography>
          </Box>
          {education.map((e) => (
            <Box key={e.name} sx={{ '& + &': { mt: 1.2 } }}>
              <Typography variant="h3">{e.name}</Typography>
              <Typography variant="body2">{e.school}, {e.year}</Typography>
            </Box>
          ))}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2.5, mb: 1 }}>
            <TranslateIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h2" sx={{ fontSize: '1.6rem' }}>Languages</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
            {languages.map((l) => (
              <Chip
                key={l.lang}
                label={<><span lang={l.lang}>{l.label}</span>{l.english && <small style={{ marginLeft: 4, opacity: 0.7 }}> {l.english}</small>}</>}
                variant="outlined"
                sx={{ borderColor: '#7d95a0' }}
              />
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
