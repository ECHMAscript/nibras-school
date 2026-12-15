import { StrictMode, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/source-serif-4'
import '@fontsource-variable/noto-naskh-arabic'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import './themes.css'
import './styles.css'
import './media.css'
import './pages.css'

/**
 * Shows one page. Each page's HTML loads its own entry in src/entries, so a
 * visitor downloads the code for the page they open and the shared parts, not every page.
 */
export function mount(Page: ComponentType) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode><Page /></StrictMode>,
  )
}
