import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Baby, BookOpen, Palette, Heart, Package, AlertCircle, Download } from 'lucide-react'
import dataService from '../../data/dataService'
import type { StationeryItem } from '../../types/fee-types'

const LittleBeeStationeryList: React.FC = () => {
  const [stationeryItems, setStationeryItems] = useState<StationeryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStationery = async () => {
      console.log('🔄 Loading Little Bee stationery...')
      try {
        const items = await dataService.getStationeryList('daycare')
        console.log('✅ Little Bee stationery loaded:', items)
        setStationeryItems(items)
      } catch (error) {
        console.error('❌ Failed to load Little Bee stationery:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStationery()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (stationeryItems.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-center">
          <AlertCircle className="w-6 h-6 text-yellow-600 mr-3" />
          <h2 className="text-xl font-semibold text-yellow-800">Stationery List Not Available</h2>
        </div>
        <p className="text-yellow-700 mt-2">
          The stationery list for Little Bee Daycare is currently not available. Please contact us for current requirements.
        </p>
      </div>
    )
  }

  // Group stationery items by category
  const groupedItems = stationeryItems.reduce((acc, item) => {
    const category = item.item_category || 'general'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(item)
    return acc
  }, {} as Record<string, StationeryItem[]>)

  // Category display names and icons
  const categoryInfo: Record<string, { name: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
    grade_r: { name: 'Grade R', icon: BookOpen, color: 'text-blue-600' },
    grade_rr: { name: 'Grade RR', icon: Palette, color: 'text-green-600' },
    grade_rrr_plus3: { name: 'Grade RRR (3+ years)', icon: Heart, color: 'text-purple-600' },
    grade_rrr_under3: { name: 'Grade RRR (Under 3)', icon: Baby, color: 'text-pink-600' },
    toiletries: { name: 'Toiletries', icon: Package, color: 'text-orange-600' },
    general: { name: 'General Items', icon: Package, color: 'text-gray-600' }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Little Bee Daycare</h1>
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">2026 Stationery Requirements</h2>
        <p className="text-gray-600">
          All items must be clearly marked with your child's name
        </p>
      </div>

      {/* Download Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-6"
      >
        <a
          href="/downloads/FEES STRUCTURE AND STATIONERY 2026 LITTLE BEE.pdf"
          download
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-5 h-5 mr-2" />
          Download as PDF
        </a>
        <p className="mt-3 text-sm text-gray-600 font-medium">
          📌 Note: The school does not sell stationery or uniforms. Parents must purchase items independently.
        </p>
      </motion.div>

      {/* Stationery Categories */}
      <div className="grid gap-6">
        {Object.entries(groupedItems).map(([category, items], index) => {
          const categoryData = categoryInfo[category] || categoryInfo.general
          const IconComponent = categoryData.icon
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center mb-4">
                <IconComponent className={`w-6 h-6 ${categoryData.color} mr-3`} />
                <h3 className="text-xl font-semibold text-gray-800">{categoryData.name}</h3>
                <span className="ml-auto bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                  {items.length} items
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 border border-gray-200 rounded">
                    <div>
                      <span className="text-gray-800 font-medium">{item.item_name}</span>
                      {item.description && (
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      )}
                    </div>
                    <span className={`font-semibold ${categoryData.color}`}>
                      R{parseFloat(item.amount).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-blue-50 border border-blue-200 rounded-lg p-6"
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-3">Important Notes</h3>
        <ul className="space-y-2 text-blue-700">
          <li>• All items must be clearly labeled with your child's full name</li>
          <li>• Please ensure all stationery is replaced when depleted</li>
          <li>• Contact the school office if you have any questions about specific requirements</li>
          <li>• Some items may be shared for group activities</li>
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default LittleBeeStationeryList
