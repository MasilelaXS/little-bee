import React from 'react'
import { InstitutionProvider } from './contexts/InstitutionContext'
import Header from './components/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Subjects from './sections/Subjects'
import Gallery from './sections/Gallery'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import './styles/custom.css'

function App() {
  return (
    <InstitutionProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <About />
          <Subjects />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </InstitutionProvider>
  )
}

export default App
