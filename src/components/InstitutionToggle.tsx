import React from 'react'
import { motion } from 'framer-motion'
import { Baby, GraduationCap } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'

const InstitutionSelector: React.FC = () => {
  const { activeInstitution, setActiveInstitution } = useInstitution()

  return (
    <div className="flex justify-center mb-8">
      <div className="bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20">
        <div className="flex">
          <motion.button
            onClick={() => setActiveInstitution('daycare')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center ${
              activeInstitution === 'daycare'
                ? 'bg-white text-amber-800 shadow-lg'
                : 'text-white hover:text-amber-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Baby className="w-4 h-4 mr-2" />
            Little Bee Daycare
          </motion.button>
          
          <motion.button
            onClick={() => setActiveInstitution('memis')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center ${
              activeInstitution === 'memis'
                ? 'bg-white text-amber-800 shadow-lg'
                : 'text-white hover:text-amber-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <GraduationCap className="w-4 h-4 mr-2" />
            MEMIS Primary School
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default InstitutionSelector
