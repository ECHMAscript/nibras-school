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
import './pages.css'
import App from './App'
import { GalleryPage } from './GalleryPage'
import { AboutPage } from './pages/AboutPage'
import { AdmissionsPage } from './pages/AdmissionsPage'
import { ContactPage } from './pages/ContactPage'
import { CurriculumPage } from './pages/CurriculumPage'
import { CareersPage } from './pages/CareersPage'
import { page, type Page } from './content'
import type { ComponentType } from 'react'

const pages: Partial<Record<Page, ComponentType>> = { gallery: GalleryPage, about: AboutPage, admissions: AdmissionsPage, contact: ContactPage, curriculum: CurriculumPage, careers: CareersPage }
const Current = pages[page] ?? App

createRoot(document.getElementById('root')!).render(
  <StrictMode><Current /></StrictMode>,
)
