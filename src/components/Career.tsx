import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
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
    <Box component="section" id="career" className="career" sx={{ pt: { xs: 2.8, md: 4.5 } }}>
      <Typography
        sx={{
          fontFamily: '"Zilla Slab", Georgia, serif', fontWeight: 500,
          fontSize: 'clamp(1.45rem, 2.5vw, 2.05rem)', lineHeight: 1.3,
          color: 'secondary.main', maxWidth: '46rem', textWrap: 'pretty',
        }}
      >
        {person.intro}
      </Typography>

      <Box
        className="strip"
        role="group"
        aria-label="Products, oldest to newest"
        sx={{ display: 'flex', gap: { xs: '2px', sm: '3px' }, mt: 3.5 }}
      >
        {oldestFirst.map((r) => (
          <Box
            component="button"
            key={r.id}
            aria-pressed={r.id === current.id}
            aria-label={`${r.product}, ${range(r)}`}
            title={r.product}
            onClick={() => onSelect(r)}
            sx={{
              flex: '1 1 0', flexGrow: months(r), minWidth: 'min(66px, (100% - 24px) / 9)',
              height: 58, border: 0,
              p: { xs: '0.3rem 3px', sm: '0.3rem 0.5rem' },
              bgcolor: r.id === current.id ? 'primary.main' : 'background.paper',
              color: r.id === current.id ? '#fff' : 'secondary.main',
              textAlign: 'left',
              fontSize: { xs: '0.75rem', sm: '0.9rem' },
              cursor: 'pointer',
              borderTop: '5px solid',
              borderTopColor: r.id === current.id ? 'secondary.main' : '#8fb9bb',
              '&:hover': { bgcolor: r.id === current.id ? 'primary.main' : '#cfe3e5' },
              fontFamily: 'inherit',
            }}
          >
            <Box component="span" sx={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {r.product}
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: { xs: 'none', sm: 'flex' }, justifyContent: 'space-between', gap: 1, mt: 0.5, color: 'text.secondary', fontSize: '0.95rem' }}>
        <span>2018</span>
        <span>Nine products, oldest to newest. Select one.</span>
        <span>Today</span>
      </Box>

      <Card variant="outlined" sx={{ mt: 2.2, minHeight: { xs: '12rem', sm: '9.5rem' }, borderColor: 'divider', borderRadius: 1 }} aria-live="polite">
        <CardContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
          <Typography variant="h2" sx={{ fontSize: '1.6rem' }}>{current.product}</Typography>
          <Typography variant="body2" sx={{ mt: 0.3 }}>{current.title}, {range(current)}</Typography>
          <Typography sx={{ mt: 0.5 }}>{current.summary}</Typography>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon />}
            onClick={() => onReadMore(current)}
            sx={{ mt: 1, color: 'primary.main', fontWeight: 600, px: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }}
          >
            Read the full role
          </Button>
        </CardContent>
      </Card>
    </Box>
  )
}
