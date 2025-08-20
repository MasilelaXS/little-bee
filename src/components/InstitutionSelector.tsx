import React from 'react'
import { motion } from 'framer-motion'

interface InstitutionSelectorProps {
  activeInstitution: 'daycare' | 'memis'
  onSelect: (institution: 'daycare' | 'memis') => void
}

const InstitutionSelector: React.FC<InstitutionSelectorProps> = ({ activeInstitution, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20"
    >
      <h3 className="text-white text-lg font-semibold mb-4 text-center">Choose Your Educational Journey</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Little Bee Daycare */}
        <motion.button
          onClick={() => onSelect('daycare')}
          className={`p-6 rounded-xl transition-all duration-300 border-2 ${
            activeInstitution === 'daycare'
              ? 'bg-white/20 border-white text-white shadow-lg'
              : 'bg-white/5 border-white/30 text-white/80 hover:bg-white/10'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex flex-col items-center">
            <img 
              src="/assets/images/logos/logo-desktop.png" 
              alt="Little Bee Daycare" 
              className="h-12 w-auto mb-3 filter brightness-0 invert"
            />
            <h4 className="font-bold text-lg mb-2">Little Bee Daycare</h4>
            <p className="text-sm opacity-90">Ages 12 months - 6 years</p>
            <p className="text-xs opacity-75 mt-1">Early Childhood Development</p>
          </div>
        </motion.button>

        {/* MEMIS Primary School */}
        <motion.button
          onClick={() => onSelect('memis')}
          className={`p-6 rounded-xl transition-all duration-300 border-2 ${
            activeInstitution === 'memis'
              ? 'bg-white/20 border-white text-white shadow-lg'
              : 'bg-white/5 border-white/30 text-white/80 hover:bg-white/10'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex flex-col items-center">
            <img 
              src="/assets/images/logos/memis.jpg" 
              alt="MEMIS Primary School" 
              className="h-12 w-auto mb-3 rounded"
            />
            <h4 className="font-bold text-lg mb-2">MEMIS Primary School</h4>
            <p className="text-sm opacity-90">Grades 1 - 4</p>
            <p className="text-xs opacity-75 mt-1">Formal Primary Education</p>
          </div>
        </motion.button>
      </div>
    </motion.div>
  )
}

export default InstitutionSelector
