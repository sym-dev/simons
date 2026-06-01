import { useState } from 'react'
/*import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'*/
import './App.css'
import Navbar from './components/navbar'
import Home from './components/home'
import Experience from './components/experience'
import Jobs from './components/jobs'
import Footer from './components/footer'
import Contact from './components/contact'
import Projects from './components/projects'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Home />
    <Experience />
    <Projects/>
    <Jobs />
    <Contact />
    <Footer />
    </>
  )
}

export default App
