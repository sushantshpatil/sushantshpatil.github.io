import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 600, md: 960, lg: 1200, xl: 1536 },
  },
  palette: {
    primary: { main: '#0b766f', light: '#7fd6cd' },
    secondary: { main: '#1b2a41' },
    text: { primary: '#223047', secondary: '#55637a' },
    background: { default: '#fff', paper: '#e3eef0' },
    divider: '#cfdadf',
  },
  typography: {
    fontFamily: 'Hind, system-ui, sans-serif',
    h1: { fontFamily: '"Zilla Slab", Georgia, serif', fontWeight: 600, lineHeight: 1.12, color: '#1b2a41' },
    h2: { fontFamily: '"Zilla Slab", Georgia, serif', fontWeight: 600, lineHeight: 1.12, fontSize: '1.9rem', color: '#1b2a41' },
    h3: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.35 },
    h4: { fontFamily: '"Zilla Slab", Georgia, serif', fontWeight: 600, lineHeight: 1.12, fontSize: '1.45rem', color: '#1b2a41' },
    body1: { lineHeight: 1.55 },
    body2: { lineHeight: 1.55, color: '#55637a' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': { fontSize: '106.25%', scrollBehavior: 'smooth' },
        '*, *::before, *::after': { boxSizing: 'border-box' },
        a: { color: 'inherit', textUnderlineOffset: '0.2em' },
        img: { display: 'block' },
        'li::marker': { color: '#0b766f' },
        'li + li': { marginTop: '0.35rem' },
        ':focus-visible': { outline: '3px solid #0b766f', outlineOffset: '3px' },
        'article:focus': { outline: 'none' },
        '@media (prefers-reduced-motion: reduce)': { ':root': { scrollBehavior: 'auto' } },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 3,
          fontFamily: 'Hind, system-ui, sans-serif',
          fontSize: '0.93rem',
          height: 'auto',
          padding: '0.25rem 0.1rem 0.12rem',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontFamily: 'Hind, system-ui, sans-serif' },
      },
    },
  },
})

export default theme
