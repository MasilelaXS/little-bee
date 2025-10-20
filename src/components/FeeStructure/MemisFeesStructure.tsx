import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, AlertCircle, CreditCard, UserPlus, Shirt } from 'lucide-react'
import dataService from '../../data/dataService'
import type { FeeStructure, FeeItem } from '../../types/fee-types'

const MemisFeesStructure: React.FC = () => {
  const [feeStructure, setFeeStructure] = useState<FeeStructure | null>(null)
  const [enrollmentFees, setEnrollmentFees] = useState<FeeItem[]>([])
  const [monthlyFees, setMonthlyFees] = useState<FeeItem[]>([])
  const [uniformItems, setUniformItems] = useState<FeeItem[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    const loadFeeData = async () => {
      console.log('🔄 Loading MEMIS fee data...')
      try {
        const [structure, enrollment, monthly, uniforms] = await Promise.all([
          dataService.getFeeStructure('memis'),
          dataService.getEnrollmentFees('memis'),
          dataService.getMonthlyFees('memis'),
          dataService.getUniformItems('memis')
        ])
        
        console.log('✅ MEMIS fee data loaded:', { structure, enrollment, monthly, uniforms })
        setFeeStructure(structure)
        setEnrollmentFees(enrollment)
        setMonthlyFees(monthly)
        setUniformItems(uniforms)
      } catch (error) {
        console.error('❌ Failed to load MEMIS fee data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFeeData()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!feeStructure && enrollmentFees.length === 0 && monthlyFees.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center p-8"
      >
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-yellow-600 mr-3" />
            <h2 className="text-xl font-semibold text-yellow-800">Fee Structure Not Available</h2>
          </div>
          <p className="text-yellow-700 mt-2">
            The fee structure for MEMIS is currently not available. Please contact us for current fees.
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {feeStructure?.title || 'MEMIS Fees'}
        </h1>
        <p className="text-gray-600">
          Academic Year: {feeStructure?.academic_year || 'Current Year'}
        </p>
      </div>

      {/* Enrollment Fees */}
      {enrollmentFees.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-4">
            <UserPlus className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Enrollment Fees</h2>
          </div>
          <div className="grid gap-4">
            {enrollmentFees.map((fee) => (
              <div key={fee.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{fee.item_name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{fee.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">R{parseFloat(fee.amount).toLocaleString()}</p>
                    <p className="text-sm text-gray-500">{fee.payment_frequency}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Monthly Fees */}
      {monthlyFees.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-4">
            <Calendar className="w-6 h-6 text-green-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Monthly Fees</h2>
          </div>
          <div className="grid gap-4">
            {monthlyFees.map((fee) => (
              <div key={fee.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{fee.item_name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{fee.description}</p>
                    {fee.discount_percentage && parseFloat(fee.discount_percentage) > 0 && (
                      <div className="mt-2">
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                          {fee.discount_percentage}% discount if paid by 31 Jan
                        </span>
                        {fee.discounted_amount && (
                          <p className="text-sm text-green-600 mt-1">
                            Annual discounted: R{parseFloat(fee.discounted_amount).toLocaleString()}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">R{parseFloat(fee.amount).toLocaleString()}</p>
                    <p className="text-sm text-gray-500">{fee.payment_frequency}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Uniform Items */}
      {uniformItems.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-4">
            <Shirt className="w-6 h-6 text-purple-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">School Uniforms</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {uniformItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 border border-gray-200 rounded">
                <span className="text-gray-800">{item.item_name}</span>
                <span className="font-semibold text-purple-600">R{parseFloat(item.amount).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Banking Details */}
      {feeStructure?.banking_account_name && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-4">
            <CreditCard className="w-6 h-6 text-indigo-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Banking Details</h2>
          </div>
          <div className="space-y-2">
            <p><span className="font-medium">Account Name:</span> {feeStructure.banking_account_name}</p>
            <p><span className="font-medium">Bank:</span> {feeStructure.banking_bank}</p>
            <p><span className="font-medium">Account Number:</span> {feeStructure.banking_account_number}</p>
            <p><span className="font-medium">Branch Code:</span> {feeStructure.banking_branch_code}</p>
          </div>
        </motion.div>
      )}

      {/* Contact Information */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-green-50 border border-green-200 rounded-lg p-6"
      >
        <div className="flex items-center mb-4">
          <GraduationCap className="w-6 h-6 text-green-600 mr-3" />
          <h2 className="text-xl font-semibold text-green-800">Need More Information?</h2>
        </div>
        <p className="text-green-700">
          For detailed fee structures, payment options, and additional information, 
          please contact MEMIS directly.
        </p>
      </motion.div>
    </motion.div>
  )
}

export default MemisFeesStructure
