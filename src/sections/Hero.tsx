import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Baby, Clock, GraduationCap, ChevronDown } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'
import InstitutionToggle from '../components/InstitutionToggle'

const Hero: React.FC = () => {
  const [currentWord, setCurrentWord] = useState(0)
  const { activeInstitution } = useInstitution()
  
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
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Institution Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          <InstitutionToggle />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-xl md:text-2xl font-light mb-4 text-amber-100">
            {activeInstitution === 'daycare' ? 'At Little Bee Daycare we' : 'At MEMIS Primary School we'}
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
            ? "Nurturing young minds in a safe, stimulating environment where children can grow, learn, and discover their potential."
            : "Empowering primary school learners with quality education, building strong foundations in academics and character development."
          }
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={scrollToAbout}
            className="text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl bg-accent-green hover:bg-green-600"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More About Us
          </motion.button>
          
          <motion.a
            href={activeInstitution === 'daycare' 
              ? "/assets/pdfs/application-forms-little-bee-2026.pdf"
              : "/assets/pdfs/application-forms-little-bee-2026.pdf" // Will be separate MEMIS form
            }
            target="_blank"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-accent-green text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {activeInstitution === 'daycare' ? 'Apply for Daycare 2026' : 'Apply for Grade 1-4 2026'}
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
            { icon: Baby, title: '12 months - 6 years', desc: 'Age-appropriate programs' },
            { icon: Clock, title: '06:00 - 18:00', desc: 'Monday to Friday' },
            { icon: GraduationCap, title: 'Qualified Staff', desc: '4-5 years experience' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center mb-3">
                <feature.icon className="w-8 h-8 text-amber-300" />
              </div>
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
          <ChevronDown className="w-6 h-6" />
        </button>
      </motion.div>
    </section>
  )
}

export default Hero
