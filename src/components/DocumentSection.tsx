import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, CreditCard, BookOpen, X } from 'lucide-react'
import MemisFeesStructure from './FeeStructure/MemisFeesStructure'
import LittleBeeFeesStructure from './FeeStructure/LittleBeeFeesStructure'
import MemisStationeryList from './FeeStructure/MemisStationeryList'
import LittleBeeStationeryList from './FeeStructure/LittleBeeStationeryList'

interface DocumentSectionProps {
  activeInstitution: 'daycare' | 'memis'
}

type ComponentType = 'fees' | 'stationery' | null

const DocumentSection: React.FC<DocumentSectionProps> = ({ activeInstitution }) => {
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

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl shadow-xl p-8 border border-amber-100"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Documents & Forms */}
          <div>
            <h3 className="text-2xl font-bold text-amber-800 mb-6 flex items-center">
              <FileText className="w-6 h-6 mr-2" />
              {activeInstitution === 'daycare' ? '2026 Daycare Documents' : '2026 Primary School Documents'}
            </h3>
            
            {/* Fee Structure */}
            <div className="mb-6">
              <motion.button
                onClick={() => setActiveComponent('fees')}
                className="w-full flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group border border-blue-200"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <CreditCard className="w-5 h-5 text-blue-600 mr-3" />
                <div className="text-left">
                  <div className="font-semibold text-gray-800 group-hover:text-blue-800 transition-colors">
                    2026 Fee Structure
                  </div>
                  <div className="text-sm text-gray-600">
                    View enrollment fees, monthly rates, and payment details
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Stationery List */}
            <div className="mb-6">
              <div className="space-y-2">
                <motion.button
                  onClick={() => setActiveComponent('stationery')}
                  className="w-full flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group border border-green-200"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <BookOpen className="w-5 h-5 text-green-600 mr-3" />
                  <div className="text-left flex-1">
                    <div className="font-semibold text-gray-800 group-hover:text-green-800 transition-colors">
                      2026 Stationery List
                    </div>
                    <div className="text-sm text-gray-600">
                      {activeInstitution === 'daycare' 
                        ? 'Age-appropriate supplies and learning materials'
                        : 'Grade-specific supplies and textbook requirements'
                      }
                    </div>
                  </div>
                </motion.button>
                <motion.a
                  href={activeInstitution === 'daycare' 
                    ? '/downloads/FEES STRUCTURE AND STATIONERY 2026 LITTLE BEE.pdf'
                    : '/downloads/FEES STRUCTURE  Stationery 2026 MEMIS.pdf'}
                  target="_blank"
                  download={activeInstitution === 'daycare' 
                    ? 'FEES STRUCTURE AND STATIONERY 2026 LITTLE BEE.pdf'
                    : 'FEES STRUCTURE  Stationery 2026 MEMIS.pdf'}
                  className="block w-full text-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  📄 Download Stationery PDF
                </motion.a>
              </div>
            </div>

            {/* Application Form */}
            <div className="mb-6">
              <motion.a
                href={`/downloads/${activeInstitution === 'daycare' ? 'application-forms-little-bee-2026.pdf' : 'application-forms-memis-2026.pdf'}`}
                target="_blank"
                download={activeInstitution === 'daycare' ? 'application-forms-little-bee-2026.pdf' : 'application-forms-memis-2026.pdf'}
                className="flex items-center p-4 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors group border border-amber-200"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <FileText className="w-5 h-5 text-amber-600 mr-3" />
                <div className="text-left">
                  <div className="font-semibold text-gray-800 group-hover:text-amber-800 transition-colors">
                    {activeInstitution === 'daycare' ? 'Little Bee Application Form' : 'MEMIS Application Form'}
                  </div>
                  <div className="text-sm text-gray-600">
                    Download and complete the enrollment application
                  </div>
                </div>
              </motion.a>
            </div>

            {/* Required Documents */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-800 flex items-center">
                  <FileText className="w-5 h-5 text-gray-600 mr-2" />
                  Required Documents When Applying
                </h4>
                <motion.a
                  href="/downloads/required-documents-2026.pdf"
                  target="_blank"
                  download="required-documents-2026.pdf"
                  className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white text-sm rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download PDF
                </motion.a>
              </div>
              <p className="text-sm text-red-600 font-medium mb-3">
                APPLICATIONS WILL NOT BE PROCESSED UNLESS THE DOCUMENTS REQUESTED BELOW ARE ATTACHED
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  A certified copy of the learner's birth certificate / ID document
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  2 x ID Photos
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Copy of learner's residence/study permit (if a foreign learner)
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Copy of both parent's/guardian's ID documents
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Up to date immunization/clinic card (Crèche - Grade 3)
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Proof of residence (Account Holder)
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Copy of up to final 2023 Academic Report
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Copy of medical aid card (if any)
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                  Copy of doctor's report (in case of pre-existing medical condition eg. Asthma, Epilepsy etc.)
                </li>
              </ul>
            </div>
          </div>

          {/* Right - Opening Hours */}
          <div>
            <h3 className="text-2xl font-bold text-amber-800 mb-6 flex items-center">
              ⏰ Our Opening Times
            </h3>
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-6 rounded-xl">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Monday - Friday:</span>
                  <span>06:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Saturday:</span>
                  <span>07:00 - 13:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Sunday:</span>
                  <span>Closed</span>
                </div>
                <div className="border-t border-amber-300 pt-4 mt-4">
                  <p className="text-sm opacity-90">
                    Extended hours available by arrangement. 
                    Please contact us for special requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Quick Contact</h4>
              <p className="text-sm text-blue-700">
                For any questions about enrollment or our programs, 
                call us at <strong>012 345 6789</strong> or email 
                <strong> info@littlebeedaycare.co.za</strong>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Component Modal */}
      {activeComponent && renderComponent()}
    </>
  )
}

export default DocumentSection
