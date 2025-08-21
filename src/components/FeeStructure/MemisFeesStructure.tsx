import React from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Calendar, AlertCircle, ShoppingBag } from 'lucide-react'
import dataService from '../../data/dataService'

const MemisFeesStructure: React.FC = () => {
  // Get accurate fee data from data service
  const feeStructure = dataService.getFeeStructure('memis')
  const feesData = feeStructure?.data
  
  if (!feesData) {
    return <div className="text-center p-8">Loading fee structure...</div>
  }

  // Type-safe access to fee data
  const memisFeesData = feesData.monthlyFees as {
    grades: string
    monthly: number
    annual: number
    discounted: number
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">2026 MEMIS Fees Structure</h1>
        <p className="text-gray-600">Comprehensive fee schedule for Primary Education</p>
      </motion.div>

      {/* Enrollment Fees */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center mb-4">
          <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">Enrollment & Re-Registration Fees</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800">New Learners</h3>
            <p className="text-2xl font-bold text-blue-600">R{feesData.enrollment.newLearners.toLocaleString()}</p>
            <p className="text-sm text-blue-600">Enrolment Fee</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800">Current Learners</h3>
            <p className="text-2xl font-bold text-green-600">R{feesData.enrollment.reRegistration.toLocaleString()}</p>
            <p className="text-sm text-green-600">Annual Re-registration Fee</p>
          </div>
        </div>
        <p className="text-sm text-red-600 mt-3 font-medium">
          <AlertCircle className="w-4 h-4 inline mr-1" />
          Non-refundable (Payable on approval of application)
        </p>
      </motion.div>

      {/* School Fees */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center mb-4">
          <Calendar className="w-6 h-6 text-green-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">School Fees 2026</h2>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-800">{memisFeesData.grades}</h3>
            <p className="text-lg font-bold text-gray-700">R{memisFeesData.monthly.toLocaleString()}/month</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800">Monthly Payment</h4>
              <p className="text-xl font-bold text-blue-600">R{memisFeesData.monthly.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Per month</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800">Annual Payment</h4>
              <p className="text-xl font-bold text-orange-600">R{memisFeesData.annual.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Full year</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800">Annual Discounted</h4>
              <p className="text-xl font-bold text-green-600">R{memisFeesData.discounted.toLocaleString()}</p>
              <p className="text-sm text-green-600">Save 5%</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Banking Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center mb-4">
          <CreditCard className="w-6 h-6 text-purple-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">Banking Details</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">School Fees</h3>
            <p><span className="font-medium">Account Name:</span> {feesData.bankingDetails.accountName}</p>
            <p><span className="font-medium">Bank:</span> {feesData.bankingDetails.bank}</p>
            <p><span className="font-medium">Account Number:</span> {feesData.bankingDetails.accountNumber}</p>
            <p><span className="font-medium">Branch Code:</span> {feesData.bankingDetails.branchCode}</p>
            <p><span className="font-medium">Account Type:</span> {feesData.bankingDetails.accountType}</p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <h3 className="font-semibold text-orange-800 mb-2">Uniform Orders</h3>
            <p><span className="font-medium">Bank:</span> {feesData.uniformBanking?.bank}</p>
            <p><span className="font-medium">Account Number:</span> {feesData.uniformBanking?.accountNumber}</p>
            <p><span className="font-medium">Account Holder:</span> {feesData.uniformBanking?.accountHolder}</p>
          </div>
        </div>
      </motion.div>

      {/* Uniform Prices */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center mb-4">
          <ShoppingBag className="w-6 h-6 text-indigo-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">Uniform Price List</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {feesData.uniform && Object.entries(feesData.uniform as Record<string, number>).map(([item, price]) => (
            <div key={item} className="bg-indigo-50 p-3 rounded-lg">
              <h4 className="font-medium text-gray-800 capitalize">{item.replace(/([A-Z])/g, ' $1').trim()}</h4>
              <p className="text-lg font-bold text-indigo-600">R{price}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center mb-4">
          <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">Important Notes</h2>
        </div>
        <div className="space-y-3">
          {feesData.importantNotes.map((note: string, index: number) => (
            <div key={index} className="flex items-start">
              <span className="w-6 h-6 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                {index + 1}
              </span>
              <p className="text-gray-700 leading-relaxed">{note}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default MemisFeesStructure
