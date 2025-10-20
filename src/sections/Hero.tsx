import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInstitution } from '../contexts/InstitutionContext'
import InstitutionSelector from '../components/InstitutionSelector'

const Hero: React.FC = () => {
  const [currentWord, setCurrentWord] = useState(0)
  const { activeInstitution, setActiveInstitution } = useInstitution()
  
  const daycareWords = ['Play', 'Read', 'Learn', 'Grow', 'Explore']
  const memisWords = ['Learn', 'Achieve', 'Excel', 'Succeed', 'Thrive']
  
  const words = activeInstitution === 'daycare' ? daycareWords : memisWords

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [words.length])

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/images/hero/hero-1200w.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/70 via-amber-800/60 to-orange-800/70"></div>
      </div>

      {/* Floating Bee Animation */}
      <motion.div
        className="absolute top-20 right-10 text-6xl"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🐝
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 py-16 md:py-24 max-w-4xl mx-auto">
        {/* Institution Selector */}
        <InstitutionSelector 
          activeInstitution={activeInstitution}
          onSelect={setActiveInstitution}
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xl md:text-2xl font-light mb-4 text-amber-100">
            {activeInstitution === 'daycare' 
              ? 'At Little Bee Daycare we' 
              : 'At MEMIS Primary School we'}
          </h2>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <motion.span
              key={currentWord}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="inline-block text-amber-300"
            >
              {words[currentWord]}
            </motion.span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl text-amber-100 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          {activeInstitution === 'daycare' 
            ? 'Nurturing young minds in a safe, stimulating environment where children can grow, learn, and discover their potential.'
            : 'Providing quality primary education with a comprehensive curriculum that prepares students for academic excellence and future success.'}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={scrollToAbout}
            className="text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{
              backgroundColor: '#84b693',
              '--hover-bg': '#6a9c7a'
            } as React.CSSProperties}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#6a9c7a'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#84b693'}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {activeInstitution === 'daycare' ? 'Learn More About Us' : 'Learn About MEMIS'}
          </motion.button>
          
          <motion.a
            href={activeInstitution === 'daycare' 
              ? '/downloads/application-forms-little-bee-2026.pdf'
              : '/downloads/application-forms-memis-2026.pdf'}
            target="_blank"
            download={activeInstitution === 'daycare' 
              ? 'application-forms-little-bee-2026.pdf'
              : 'application-forms-memis-2026.pdf'}
            className="bg-transparent border-2 border-white hover:bg-white text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
            style={{'--hover-text-color': '#84b693'} as React.CSSProperties}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'white'
              e.currentTarget.style.color = '#84b693'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = 'white'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {activeInstitution === 'daycare' ? 'Apply for Daycare 2026' : 'Apply for MEMIS 2026'}
          </motion.a>
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: '👶', title: '12 months - 6 years', desc: 'Age-appropriate programs' },
            { icon: '⏰', title: '06:00 - 18:00', desc: 'Monday to Friday' },
            { icon: '🎓', title: 'Qualified Staff', desc: '4-5 years experience' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-white text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={scrollToAbout}
          className="text-white hover:text-amber-300 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </motion.div>
    </section>
  )
}

export default Hero
