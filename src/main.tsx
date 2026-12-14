import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/source-serif-4'
import '@fontsource-variable/noto-naskh-arabic'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import './themes.css'
import './styles.css'
import './media.css'
import App from './App'
import { GalleryPage } from './GalleryPage'
import { isGalleryPage } from './content'

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isGalleryPage ? <GalleryPage /> : <App />}</StrictMode>,
)
