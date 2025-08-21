import React from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Calendar, AlertCircle, ShoppingBag, Baby } from 'lucide-react'
import dataService from '../../data/dataService'

const LittleBeeFeesStructure: React.FC = () => {
  // Get accurate fee data from data service
  const feeStructure = dataService.getFeeStructure('daycare')
  const feesData = feeStructure?.data
  
  if (!feesData) {
    return <div className="text-center p-8">Loading fee structure...</div>
  }

  // Type-safe access to fee data
  const daycareFeesData = feesData.monthlyFees as {
    regular: { monthly: number; quarterly: number; annual: number; discounted: number }
    withDiaper: { monthly: number; quarterly: number; annual: number; discounted: number }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">2026 Little Bee Daycare Fee Structure</h1>
        <p className="text-gray-600">Comprehensive fee schedule for Early Childhood Development</p>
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
        
        {/* Regular Fees */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <Baby className="w-5 h-5 mr-2" />
            Grade RRR-R (Regular)
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <h4 className="font-semibold text-gray-800">Monthly</h4>
                <p className="text-lg font-bold text-gray-700">R{daycareFeesData.regular.monthly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Quarterly</h4>
                <p className="text-lg font-bold text-gray-700">R{daycareFeesData.regular.quarterly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Annual</h4>
                <p className="text-lg font-bold text-gray-700">R{daycareFeesData.regular.annual.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Discounted</h4>
                <p className="text-lg font-bold text-green-600">R{daycareFeesData.regular.discounted.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* With Diaper Fees */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <Baby className="w-5 h-5 mr-2" />
            Grade RRR-R (With Diaper Service)
          </h3>
          <div className="bg-amber-50 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <h4 className="font-semibold text-gray-800">Monthly</h4>
                <p className="text-lg font-bold text-gray-700">R{daycareFeesData.withDiaper.monthly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Quarterly</h4>
                <p className="text-lg font-bold text-gray-700">R{daycareFeesData.withDiaper.quarterly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Annual</h4>
                <p className="text-lg font-bold text-gray-700">R{daycareFeesData.withDiaper.annual.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Discounted</h4>
                <p className="text-lg font-bold text-green-600">R{daycareFeesData.withDiaper.discounted.toLocaleString()}</p>
              </div>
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

      {/* Toiletries List */}
      {feesData.toiletries && feesData.toiletries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-4">
            <ShoppingBag className="w-6 h-6 text-pink-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Required Toiletries (Monthly)</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {feesData.toiletries.map((item: string, index: number) => (
              <div key={index} className="flex items-center p-2 bg-pink-50 rounded-lg">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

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

export default LittleBeeFeesStructure
