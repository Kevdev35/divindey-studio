
import './App.css'

import Hero from "./components/Hero"
import Projects from "./components/Projects"
import Contacto from './components/Contacto'
import Footer from "./components/Footer"
import Navbar from './components/Navbar'

function App() {
  return (
    <main className="min-h-screen  grid-pattern">
      <Navbar />
      <Hero />
      <Projects />
      <Contacto />
      <Footer className=""/>
    </main>
  )
}

export default App

