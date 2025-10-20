
import React, { useEffect } from 'react'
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
import NotFound from './pages/NotFound'
import DownloadsPage from './pages/DownloadsPage'
import { checkApiStatus } from './config/api'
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
  useEffect(() => {
    // Check API status on app startup
    checkApiStatus().then((available) => {
      if (available) {
        console.log('🚀 Frontend connected to API successfully!')
      } else {
        console.log('📁 Running with static data')
      }
    })
  }, [])

  return (
    <Router>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/" element={<MainWebsite />} />
        <Route path="/downloads" element={<DownloadsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App
