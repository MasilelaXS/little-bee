
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { InstitutionProvider } from './contexts/InstitutionContext'
import Header from './components/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Subjects from './sections/Subjects'
import Gallery from './sections/Gallery'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import AdminApp from './admin/AdminApp'
import './styles/custom.css'

// Main website component
const MainWebsite: React.FC = () => (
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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<MainWebsite />} />
      </Routes>
    </Router>
  )
}

export default App
