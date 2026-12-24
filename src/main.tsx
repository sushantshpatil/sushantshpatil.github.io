import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/hind/400.css'
import '@fontsource/hind/600.css'
import '@fontsource/zilla-slab/500.css'
import '@fontsource/zilla-slab/600.css'
import './styles.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
