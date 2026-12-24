import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import DownloadIcon from '@mui/icons-material/Download'
import EmailIcon from '@mui/icons-material/Email'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import PhoneIcon from '@mui/icons-material/Phone'
import { person } from '../data'
import photo from '../assets/sushant.jpg'
import resume from '../assets/Sushant_Patil_Resume.pdf?url'

export function Sidebar() {
  return (
    <Box
      component="header"
      className="sidebar"
      sx={{
        position: { xs: 'static', md: 'sticky' },
        top: 0,
        alignSelf: 'start',
        height: { xs: 'auto', md: '100vh' },
        overflowY: { xs: 'visible', md: 'auto' },
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 1.5, md: 2.5 },
        p: { xs: '1.5rem 1.25rem', md: '2.5rem 2rem' },
        bgcolor: 'secondary.main',
        color: '#fff',
        '& :focus-visible': { outlineColor: 'primary.light' },
      }}
    >
      <Box
        className="id-block"
        sx={{
          display: { xs: 'flex', md: 'block' },
          gap: { xs: 1.5, md: 0 },
          alignItems: { xs: 'center', md: 'stretch' },
        }}
      >
        <Box
          component="img"
          src={photo}
          alt="Portrait of Sushant Patil"
          width={220}
          height={289}
          sx={{
            width: { xs: 104, md: 150 },
            height: 'auto',
            borderBottom: '6px solid',
            borderColor: 'primary.light',
            mb: { xs: 0, md: 1.5 },
          }}
        />
        <div>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.1rem', md: '2.7rem' }, color: '#fff', mb: 0.5 }}>
            {person.name}
          </Typography>
          <Typography sx={{ color: 'primary.light', fontWeight: 600 }}>{person.title}</Typography>
          <Typography sx={{ color: '#c9d3e0' }}>{person.location}</Typography>
        </div>
      </Box>

      <Box
        component="nav"
        aria-label="Main"
        sx={{
          display: 'flex',
          flexDirection: { xs: 'row', md: 'column' },
          alignItems: 'flex-start',
          gap: { xs: 1.5, md: 0.4 },
        }}
      >
        <Link href="#career" underline="none" sx={{ color: '#fff', fontFamily: '"Zilla Slab", Georgia, serif', fontSize: '1.25rem', '&:hover': { color: 'primary.light' } }}>Career</Link>
        <Link href="#experience" underline="none" sx={{ color: '#fff', fontFamily: '"Zilla Slab", Georgia, serif', fontSize: '1.25rem', '&:hover': { color: 'primary.light' } }}>Experience</Link>
        <Link href="#background" underline="none" sx={{ color: '#fff', fontFamily: '"Zilla Slab", Georgia, serif', fontSize: '1.25rem', '&:hover': { color: 'primary.light' } }}>Background</Link>
      </Box>

      <Box className="contact" sx={{ mt: { xs: 0, md: 'auto' }, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.6 }}>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          href={resume}
          download="Sushant_Patil_Resume.pdf"
          sx={{
            bgcolor: 'primary.light', color: 'secondary.main', fontWeight: 600,
            fontSize: '1rem', px: 1.5, py: 0.8, mb: 0.5, borderRadius: 0,
            '&:hover': { bgcolor: '#fff' },
          }}
        >
          Download resume
        </Button>
        <Link href={`mailto:${person.email}`} underline="hover" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.8, fontSize: '0.95rem' }}>
          <EmailIcon fontSize="small" /> {person.email}
        </Link>
        <Link href={person.linkedin} target="_blank" rel="noreferrer" underline="hover" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.8, fontSize: '0.95rem' }}>
          <LinkedInIcon fontSize="small" /> linkedin.com/in/sushantshpatil
        </Link>
        {person.phone && (
          <Link href={`tel:${person.phone.replace(/\s/g, '')}`} underline="hover" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.8, fontSize: '0.95rem' }}>
            <PhoneIcon fontSize="small" /> {person.phone}
          </Link>
        )}
      </Box>
    </Box>
  )
}
