
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import ShimmerStars from './components/ShimmerStars'
import Projects from './components/Projects'
import Contact from './components/Contact'
import PijakDetail from './components/Project/PijakDetail'
import EchoDetail from './components/Project/EchoDetail'
import EchoV2 from './components/Project/EchoV2'
import GrowsistantDetail from './components/Project/Growsistant'

function HomePage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ShimmerStars />
      <Projects />
      <Contact />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/pijak" element={<PijakDetail />} />
        <Route path="/projects/echo-app-version-1" element={<EchoDetail />} />
        <Route path="/projects/echo-app-version-2" element={<EchoV2 />} />
        <Route path="/projects/growsistant-web" element={<GrowsistantDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
