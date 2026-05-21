import { Routes, ScrollRestoration } from 'react-router-dom'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
// import CustomCursor from './components/Customcursor'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { Route } from 'react-router-dom'

function App() {

  return (
    <div className="bg-[#050505] selection:bg-blue-500 selection:text-white">
   <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
   </div>
  )
}

export default App
