import { useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Ecosystem from './components/Ecosystem'
import Technology from './components/Technology'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    document.title = 'DIGITAL — The Future Is Digital'
  }, [])

  return (
    <div className="relative min-h-screen bg-bg text-white overflow-x-hidden">
      <div className="noise-overlay" />
      
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Ecosystem />
        <Technology />
        <Roadmap />
        <Community />
      </main>
      
      <Footer />
    </div>
  )
}

export default App
