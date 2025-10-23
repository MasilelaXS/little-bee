import React from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, Calculator, CheckSquare, School, Baby } from 'lucide-react'

interface DownloadItem {
  id: string
  name: string
  description: string
  file: string
  icon: React.ComponentType<{ className?: string }>
  category: 'application' | 'fees' | 'requirements'
  institution: 'daycare' | 'memis' | 'both'
  year: string
  size?: string
}

interface DownloadsProps {
  institution?: 'daycare' | 'memis' | 'both'
  compact?: boolean
  showTitle?: boolean
}

const Downloads: React.FC<DownloadsProps> = ({ 
  institution = 'both', 
  compact = false,
  showTitle = true 
}) => {
  const downloadItems: DownloadItem[] = [
    {
      id: 'app-little-bee-2026',
      name: 'Little Bee Application Form',
      description: 'Complete application form for daycare enrollment',
      file: 'application-forms-little-bee-2026.pdf',
      icon: Baby,
      category: 'application',
      institution: 'daycare',
      year: '2026',
      size: '2.1 MB'
    },
    {
      id: 'app-memis-2026',
      name: 'MEMIS Application Form',
      description: 'Complete application form for MEMIS enrollment',
      file: 'application-forms-memis-2026.pdf',
      icon: School,
      category: 'application',
      institution: 'memis',
      year: '2026',
      size: '2.3 MB'
    },
    {
      id: 'fees-stationery-2026-littlebee',
      name: 'Little Bee Stationery & Fees 2026',
      description: 'Little Bee stationery list and fee structure',
      file: 'FEES STRUCTURE AND STATIONERY 2026 LITTLE BEE.pdf',
      icon: Calculator,
      category: 'fees',
      institution: 'daycare',
      year: '2026',
      size: '2.1 MB'
    },
    {
      id: 'fees-stationery-2026-memis',
      name: 'MEMIS Stationery & Fees 2026',
      description: 'MEMIS stationery list and fee structure',
      file: 'FEES STRUCTURE  Stationery 2026 MEMIS.pdf',
      icon: Calculator,
      category: 'fees',
      institution: 'memis',
      year: '2026',
      size: '1.9 MB'
    },
    {
      id: 'required-docs-2026',
      name: 'Required Documents 2026',
      description: 'Complete list of documents needed for enrollment',
      file: 'required-documents-2026.pdf',
      icon: CheckSquare,
      category: 'requirements',
      institution: 'both',
      year: '2025',
      size: '1.2 MB'
    }
  ]

  // Filter items based on institution
  const filteredItems = downloadItems.filter(item => 
    institution === 'both' || item.institution === institution || item.institution === 'both'
  )

  const handleDownload = (item: DownloadItem) => {
    const link = document.createElement('a')
    link.href = `/downloads/${item.file}`
    link.download = item.file
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Analytics tracking (optional)
    console.log(`Downloaded: ${item.name}`)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'application': return 'bg-blue-100 border-blue-200 hover:bg-blue-200'
      case 'fees': return 'bg-green-100 border-green-200 hover:bg-green-200'
      case 'requirements': return 'bg-amber-100 border-amber-200 hover:bg-amber-200'
      default: return 'bg-gray-100 border-gray-200 hover:bg-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'application': return '📋'
      case 'fees': return '💰'
      case 'requirements': return '📄'
      default: return '📁'
    }
  }

  if (compact) {
    return (
      <div className="space-y-2">
        {filteredItems.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => handleDownload(item)}
            className={`w-full flex items-center p-3 rounded-lg border-2 transition-all duration-300 group ${getCategoryColor(item.category)}`}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
              <item.icon className="w-4 h-4 text-gray-600" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="font-medium text-gray-800 text-sm">{item.name}</h4>
              {item.size && (
                <p className="text-xs text-gray-500">{item.size}</p>
              )}
            </div>
            <Download className="w-4 h-4 text-gray-500 group-hover:text-gray-700 transition-colors" />
          </motion.button>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {showTitle && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-2">📥 Download Center</h3>
          <p className="text-gray-600">Get all the forms and information you need</p>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 group hover:shadow-xl ${getCategoryColor(item.category)}`}
          >
            {/* Category badge */}
            <div className="absolute top-3 right-3 bg-white rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-sm">
              {getCategoryIcon(item.category)}
            </div>

            <div className="p-6">
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <item.icon className="w-6 h-6 text-gray-600" />
              </div>

              {/* Content */}
              <h4 className="font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                {item.name}
              </h4>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {item.description}
              </p>

              {/* Metadata */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span className="bg-white px-2 py-1 rounded-lg font-medium">
                  {item.year}
                </span>
                {item.size && (
                  <span className="bg-white px-2 py-1 rounded-lg font-medium">
                    {item.size}
                  </span>
                )}
              </div>

              {/* Download button */}
              <motion.button
                onClick={() => handleDownload(item)}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-amber-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl group-hover:scale-105"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </motion.button>
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
          </motion.div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-500 mb-2">No Downloads Available</h3>
          <p className="text-gray-400">Check back later for updates</p>
        </motion.div>
      )}
    </div>
  )
}

export default Downloads