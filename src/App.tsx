import { Astrolabe } from './components/Astrolabe'
import { Hero } from './components/Hero'
import { About, Admissions, Values } from './components/Sections'
import { HomeVideos } from './components/Videos'
import { Shell } from './Shell'

export default function App() {
  return (
    <Shell>
      <Hero />
      <About />
      <Values />
      <HomeVideos />
      <Astrolabe />
      <Admissions />
    </Shell>
  )
}
