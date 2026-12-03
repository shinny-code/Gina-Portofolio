
import './App.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import ShimmerStars from './components/ShimmerStars'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div >
        <Navbar/>
        <Hero/>
        <About/>
        <Skills/>
        <ShimmerStars/>
        <Projects/>
        <Contact/>
    </div>

  );
}

export default App
