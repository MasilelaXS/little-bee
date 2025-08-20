import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { activeInstitution, setActiveInstitution } = useInstitution()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      {/* Contact Bar - Hide when scrolled to avoid gap */}
      <div className={`py-2 text-sm transition-all duration-300 ${isScrolled ? 'hidden' : 'block'} hidden md:block`} style={{backgroundColor: 'rgba(132, 182, 147, 0.1)', borderBottom: '1px solid rgba(132, 182, 147, 0.2)'}}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6" style={{color: '#6a9c7a'}}>
            <a href="mailto:mogorwane@littlebeedaycare.co.za" className="flex items-center hover:opacity-80 transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              mogorwane@littlebeedaycare.co.za
            </a>
            <a href="tel:065 999 2663" className="flex items-center hover:opacity-80 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              065 999 2663
            </a>
            <a href="tel:083 565 9463" className="flex items-center hover:opacity-80 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              083 565 9463
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.header 
        className={`${isScrolled ? 'fixed top-0' : 'sticky top-0'} w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg' 
            : 'bg-white/90 backdrop-blur-sm'
        }`}
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Little Bee Logo */}
              <button
                onClick={() => setActiveInstitution('daycare')}
                className={`transition-opacity duration-300 ${activeInstitution === 'daycare' ? 'opacity-100' : 'opacity-60 hover:opacity-80'}`}
              >
                <img 
                  src="/assets/images/logos/logo-desktop.png" 
                  alt="Little Bee Daycare" 
                  className="h-12 w-auto"
                />
              </button>
              
              {/* Separator */}
              <div className="w-px h-8 bg-gray-300"></div>
              
              {/* MEMIS Logo - with white background handling */}
              <button
                onClick={() => setActiveInstitution('memis')}
                className={`transition-opacity duration-300 ${activeInstitution === 'memis' ? 'opacity-100' : 'opacity-60 hover:opacity-80'}`}
              >
                <img 
                  src="/assets/images/logos/memis.jpg" 
                  alt="MEMIS Primary School" 
                  className="h-12 w-auto rounded-lg shadow-sm border border-gray-200"
                />
              </button>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'About', id: 'about' },
                { label: 'Subjects', id: 'subjects' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Contact', id: 'contact' }
              ].map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-700 font-medium transition-colors relative group"
                  style={{'--hover-color': '#84b693'} as React.CSSProperties}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#84b693'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {item.label}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-green group-hover:w-full transition-all duration-300"></span>
                </motion.button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-gray-700 my-1 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div 
          className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMobileMenuOpen ? 1 : 0, 
            height: isMobileMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-white border-t border-gray-200 py-4">
            {[
              { label: 'Home', id: 'hero' },
              { label: 'About', id: 'about' },
              { label: 'Subjects', id: 'subjects' },
              { label: 'Gallery', id: 'gallery' },
              { label: 'Contact', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-3 text-gray-700 transition-colors"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#84b693'
                  e.currentTarget.style.backgroundColor = 'rgba(132, 182, 147, 0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#374151'
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                {item.label}
              </button>
            ))}
            
            {/* Mobile Contact Info */}
            <div className="border-t border-gray-200 mt-4 pt-4 px-4">
              <a href="mailto:mogorwane@littlebeedaycare.co.za" className="flex items-center py-2 text-sm" style={{color: '#6a9c7a'}}>
                <Mail className="w-4 h-4 mr-2" />
                mogorwane@littlebeedaycare.co.za
              </a>
              <a href="tel:065 999 2663" className="flex items-center py-1 text-sm" style={{color: '#6a9c7a'}}>
                <Phone className="w-4 h-4 mr-2" />
                065 999 2663
              </a>
              <a href="tel:083 565 9463" className="flex items-center py-1 text-sm" style={{color: '#6a9c7a'}}>
                <Phone className="w-4 h-4 mr-2" />
                083 565 9463
              </a>
            </div>
          </div>
        </motion.div>
      </motion.header>
    </>
  )
}

export default Header
