import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import feeStructuresData from '../../data/feeStructures.json'

interface FeeStructure {
  id: number
  institution_id: number
  title: string
  slug: string
  data: {
    enrollment: {
      newLearners: number
      reRegistration: number
    }
    monthlyFees: Record<string, unknown>
    bankingDetails: {
      accountName: string
      bank: string
      accountNumber: string
      branchCode: string
      accountType: string
    }
    uniform?: Record<string, number>
    uniformBanking?: {
      bank: string
      accountNumber: string
      accountHolder: string
    }
    toiletries?: string[]
    importantNotes: string[]
  }
  status: string
}

interface FeeStructureEditorProps {
  onBack: () => void
}

const FeeStructureEditor: React.FC<FeeStructureEditorProps> = ({ onBack }) => {
  const [feeStructures, setFeeStructures] = useState<Record<string, FeeStructure>>({})
  const [selectedStructure, setSelectedStructure] = useState<string>('')
  const [editingData, setEditingData] = useState<FeeStructure | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    setFeeStructures(feeStructuresData as Record<string, FeeStructure>)
    const firstKey = Object.keys(feeStructuresData)[0]
    if (firstKey && feeStructuresData[firstKey as keyof typeof feeStructuresData]) {
      setSelectedStructure(firstKey)
      setEditingData(feeStructuresData[firstKey as keyof typeof feeStructuresData] as FeeStructure)
    }
  }, [])

  const handleStructureChange = (structureKey: string) => {
    setSelectedStructure(structureKey)
    setEditingData(feeStructures[structureKey])
  }

  const updateField = (path: string[], value: unknown) => {
    if (!editingData) return
    
    const newData = { ...editingData }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = newData
    
    for (let i = 0; i < path.length - 1; i++) {
      if (!current[path[i]]) current[path[i]] = {}
      current = current[path[i]]
    }
    
    current[path[path.length - 1]] = value
    setEditingData(newData)
  }

  const addNote = () => {
    if (!editingData) return
    const newNotes = [...editingData.data.importantNotes, '']
    updateField(['data', 'importantNotes'], newNotes)
  }

  const removeNote = (index: number) => {
    if (!editingData) return
    const newNotes = editingData.data.importantNotes.filter((_, i) => i !== index)
    updateField(['data', 'importantNotes'], newNotes)
  }

  const updateNote = (index: number, value: string) => {
    if (!editingData) return
    const newNotes = [...editingData.data.importantNotes]
    newNotes[index] = value
    updateField(['data', 'importantNotes'], newNotes)
  }

  const addToiletryItem = () => {
    if (!editingData || !editingData.data.toiletries) return
    const newToiletries = [...editingData.data.toiletries, '']
    updateField(['data', 'toiletries'], newToiletries)
  }

  const removeToiletryItem = (index: number) => {
    if (!editingData || !editingData.data.toiletries) return
    const newToiletries = editingData.data.toiletries.filter((_, i) => i !== index)
    updateField(['data', 'toiletries'], newToiletries)
  }

  const updateToiletryItem = (index: number, value: string) => {
    if (!editingData || !editingData.data.toiletries) return
    const newToiletries = [...editingData.data.toiletries]
    newToiletries[index] = value
    updateField(['data', 'toiletries'], newToiletries)
  }

  const handleSave = async () => {
    if (!editingData) return
    
    setIsSaving(true)
    try {
      // In production, this would save to PHP backend
      // For now, we'll simulate saving to localStorage
      const updatedStructures = {
        ...feeStructures,
        [selectedStructure]: editingData
      }
      
      setFeeStructures(updatedStructures)
      localStorage.setItem('admin_fee_structures', JSON.stringify(updatedStructures))
      
      setSuccessMessage('Fee structure saved successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
      
    } catch (error) {
      console.error('Save failed:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (!editingData) {
    return <div>Loading...</div>
  }

  const institutionName = editingData.institution_id === 1 ? 'Little Bee Daycare' : 'MEMIS Primary School'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={onBack}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </motion.button>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-semibold text-gray-900">Fee Structure Editor</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {successMessage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-green-600 text-sm font-medium"
                >
                  {successMessage}
                </motion.div>
              )}
              
              <motion.button
                onClick={handleSave}
                disabled={isSaving}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Institution Selector */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Institution
          </label>
          <select
            value={selectedStructure}
            onChange={(e) => handleStructureChange(e.target.value)}
            className="w-full max-w-md px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          >
            {Object.entries(feeStructures).map(([key, structure]) => (
              <option key={key} value={key}>
                {structure.title}
              </option>
            ))}
          </select>
        </div>

        {/* Editing Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={editingData.title}
                  onChange={(e) => updateField(['title'], e.target.value)}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Institution</label>
                <input
                  type="text"
                  value={institutionName}
                  disabled
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 bg-gray-50 text-gray-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Enrollment Fees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Enrollment Fees</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Learners (R)</label>
                <input
                  type="number"
                  value={editingData.data.enrollment.newLearners}
                  onChange={(e) => updateField(['data', 'enrollment', 'newLearners'], Number(e.target.value))}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Re-registration (R)</label>
                <input
                  type="number"
                  value={editingData.data.enrollment.reRegistration}
                  onChange={(e) => updateField(['data', 'enrollment', 'reRegistration'], Number(e.target.value))}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Banking Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border p-6 lg:col-span-2"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Banking Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={editingData.data.bankingDetails.accountName}
                  onChange={(e) => updateField(['data', 'bankingDetails', 'accountName'], e.target.value)}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bank</label>
                <input
                  type="text"
                  value={editingData.data.bankingDetails.bank}
                  onChange={(e) => updateField(['data', 'bankingDetails', 'bank'], e.target.value)}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                <input
                  type="text"
                  value={editingData.data.bankingDetails.accountNumber}
                  onChange={(e) => updateField(['data', 'bankingDetails', 'accountNumber'], e.target.value)}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Branch Code</label>
                <input
                  type="text"
                  value={editingData.data.bankingDetails.branchCode}
                  onChange={(e) => updateField(['data', 'bankingDetails', 'branchCode'], e.target.value)}
                  className="w-full px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Important Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Important Notes</h3>
              <motion.button
                onClick={addNote}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 text-green-600 hover:text-green-700"
              >
                <Plus className="w-4 h-4" />
                <span>Add Note</span>
              </motion.button>
            </div>
            
            <div className="space-y-3">
              {editingData.data.importantNotes.map((note, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <textarea
                    value={note}
                    onChange={(e) => updateNote(index, e.target.value)}
                    className="flex-1 px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none"
                    rows={2}
                    placeholder="Enter important note..."
                  />
                  <motion.button
                    onClick={() => removeNote(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Toiletries (if applicable) */}
          {editingData.data.toiletries && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm border p-6 lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Required Toiletries</h3>
                <motion.button
                  onClick={addToiletryItem}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 text-green-600 hover:text-green-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Item</span>
                </motion.button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {editingData.data.toiletries.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateToiletryItem(index, e.target.value)}
                      className="flex-1 px-4 py-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                      placeholder="Enter toiletry item..."
                    />
                    <motion.button
                      onClick={() => removeToiletryItem(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FeeStructureEditor
