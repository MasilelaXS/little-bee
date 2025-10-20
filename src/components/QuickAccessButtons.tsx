import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, BookOpen, FileText, X } from 'lucide-react'
import MemisFeesStructure from './FeeStructure/MemisFeesStructure'
import LittleBeeFeesStructure from './FeeStructure/LittleBeeFeesStructure'
import MemisStationeryList from './FeeStructure/MemisStationeryList'
import LittleBeeStationeryList from './FeeStructure/LittleBeeStationeryList'
import { useInstitution } from '../contexts/InstitutionContext'

type ComponentType = 'fees' | 'stationery' | null

interface QuickAccessButtonsProps {
  variant?: 'full' | 'minimal'
  className?: string
}

const QuickAccessButtons: React.FC<QuickAccessButtonsProps> = ({ 
  variant = 'full', 
  className = '' 
}) => {
  const { activeInstitution } = useInstitution()
  const [activeComponent, setActiveComponent] = useState<ComponentType>(null)

  const closeComponent = () => setActiveComponent(null)

  const renderComponent = () => {
    if (!activeComponent) return null

    const components = {
      daycare: {
        fees: <LittleBeeFeesStructure />,
        stationery: <LittleBeeStationeryList />
      },
      memis: {
        fees: <MemisFeesStructure />,
        stationery: <MemisStationeryList />
      }
    }

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center p-4"
        onClick={closeComponent}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto relative mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={closeComponent}
            className="absolute top-4 right-4 z-10 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
          <div className="p-6">
            {components[activeInstitution][activeComponent]}
          </div>
        </motion.div>
      </motion.div>
    )
  }

  if (variant === 'minimal') {
    return (
      <>
        <div className={`space-y-2 ${className}`}>
          <button
            onClick={() => setActiveComponent('fees')}
            className="flex items-center text-sm text-gray-700 hover:text-amber-800 transition-colors"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Fee Structure
          </button>
          <button
            onClick={() => setActiveComponent('stationery')}
            className="flex items-center text-sm text-gray-700 hover:text-amber-800 transition-colors"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Stationery List
          </button>
          {/* PDF Downloads */}
          {(activeInstitution === 'daycare' ? [
            { name: 'Application Form', file: 'application-forms-little-bee-2026.pdf' },
            { name: 'Required Documents', file: 'required-documents-2026.pdf' }
          ] : [
            { name: 'Application Form', file: 'application-forms-memis-2026.pdf' },
            { name: 'Required Documents', file: 'required-documents-2026.pdf' }
          ]).map((doc, index) => (
            <a
              key={index}
              href={`/downloads/${doc.file}`}
              target="_blank"
              download={doc.file}
              className="flex items-center text-sm text-gray-700 hover:text-amber-800 transition-colors"
            >
              <FileText className="w-4 h-4 mr-2" />
              {doc.name}
            </a>
          ))}
        </div>
        {activeComponent && renderComponent()}
      </>
    )
  }

  return (
    <>
      <div className={`space-y-3 ${className}`}>
        <motion.button
          onClick={() => setActiveComponent('fees')}
          className="w-full flex items-center p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
          whileHover={{ x: 5 }}
          transition={{ duration: 0.2 }}
        >
          <CreditCard className="w-5 h-5 text-blue-600 mr-3" />
          <span className="text-gray-700 group-hover:text-blue-800 transition-colors font-medium">
            2026 Fee Structure
          </span>
        </motion.button>

        <motion.button
          onClick={() => setActiveComponent('stationery')}
          className="w-full flex items-center p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
          whileHover={{ x: 5 }}
          transition={{ duration: 0.2 }}
        >
          <BookOpen className="w-5 h-5 text-green-600 mr-3" />
          <span className="text-gray-700 group-hover:text-green-800 transition-colors font-medium">
            2026 Stationery List
          </span>
        </motion.button>

        {/* PDF Downloads */}
        {(activeInstitution === 'daycare' ? [
          { name: 'Application Form', file: 'application-forms-little-bee-2026.pdf' },
          { name: 'Required Documents', file: 'required-documents-2026.pdf' }
        ] : [
          { name: 'Application Form', file: 'application-forms-memis-2026.pdf' },
          { name: 'Required Documents', file: 'required-documents-2026.pdf' }
        ]).map((doc, index) => (
          <motion.a
            key={index}
            href={`/downloads/${doc.file}`}
            target="_blank"
            download={doc.file}
            className="flex items-center p-3 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors group"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <FileText className="w-5 h-5 text-amber-600 mr-3" />
            <span className="text-gray-700 group-hover:text-amber-800 transition-colors">
              {doc.name}
            </span>
          </motion.a>
        ))}
      </div>
      {activeComponent && renderComponent()}
    </>
  )
}

export default QuickAccessButtons
