import React, { useState, useEffect } from 'react'
import { CreditCard, Calendar, AlertCircle, UserPlus, Phone, Shirt, Package } from 'lucide-react'
import dataService from '../../data/dataService'
import type { FeeStructure, FeeItem } from '../../types/fee-types'

const LittleBeeFeesStructure: React.FC = () => {
  const [feeStructure, setFeeStructure] = useState<FeeStructure | null>(null)
  const [enrollmentFees, setEnrollmentFees] = useState<FeeItem[]>([])
  const [monthlyFees, setMonthlyFees] = useState<FeeItem[]>([])
  const [uniformItems, setUniformItems] = useState<FeeItem[]>([])
  const [toiletryItems, setToiletryItems] = useState<FeeItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFeeData = async () => {
      console.log('🔄 Loading Little Bee fee data...')
      try {
        const [structure, allFeeItems] = await Promise.all([
          dataService.getFeeStructure('daycare'),
          dataService.getFeeItems('daycare') // Get all fee items, not filtered
        ])
        
        // Filter fee items by type
        const enrollment = allFeeItems.filter(item => item.item_type === 'enrollment')
        const monthly = allFeeItems.filter(item => item.item_type === 'monthly')
        const uniforms = allFeeItems.filter(item => item.item_type === 'uniform')
        
        // Include annual and quarterly fees (these have empty item_type)
        const annualQuarterly = allFeeItems.filter(item => 
          (item.item_type === '' || !item.item_type) && 
          (item.item_name.includes('Annual') || item.item_name.includes('Quarterly'))
        )
        
        // Include toiletries (these have empty item_type and are yearly)
        const toiletries = allFeeItems.filter(item => 
          (item.item_type === '' || !item.item_type) && 
          item.item_category === 'yearly' &&
          (item.item_name.includes('Soap') || item.item_name.includes('Toilet') || 
           item.item_name.includes('lotion') || item.item_name.includes('Wipes') || 
           item.item_name.includes('Domestos') || item.item_name.includes('Tissue'))
        )
        
        console.log('✅ Little Bee fee data loaded:', { 
          structure, 
          enrollment: enrollment.length, 
          monthly: monthly.length, 
          uniforms: uniforms.length,
          annualQuarterly: annualQuarterly.length,
          toiletries: toiletries.length,
          allItems: allFeeItems.length
        })
        
        setFeeStructure(structure)
        setEnrollmentFees(enrollment)
        setMonthlyFees([...monthly, ...annualQuarterly]) // Combine monthly with annual/quarterly
        setUniformItems(uniforms)
        setToiletryItems(toiletries)
      } catch (error) {
        console.error('❌ Failed to load Little Bee fee data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFeeData()
  }, [])

  if (loading) {
    return (
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" />
    )
  }

  if (!feeStructure && enrollmentFees.length === 0 && monthlyFees.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-center">
          <AlertCircle className="w-6 h-6 text-yellow-600 mr-3" />
          <h2 className="text-xl font-semibold text-yellow-800">Fee Structure Not Available</h2>
        </div>
        <p className="text-yellow-700 mt-2">
          The fee structure for Little Bee Daycare is currently not available. Please contact us for current fees.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {feeStructure?.title || 'Little Bee Daycare Fees'}
        </h1>
        <p className="text-gray-600">
          Academic Year: {feeStructure?.academic_year || 'Current Year'}
        </p>
      </div>

      {/* Enrollment Fees */}
      {enrollmentFees.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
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
        </div>
      )}

      {/* Monthly & Annual Fees */}
      {monthlyFees.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <Calendar className="w-6 h-6 text-green-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Monthly & Annual Fees</h2>
          </div>
          <div className="grid gap-4">
            {monthlyFees.map((fee) => (
              <div key={fee.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{fee.item_name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{fee.description}</p>
                    {fee.discount_percentage && parseFloat(fee.discount_percentage) > 0 && (
                      <div className="mt-2">
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                          {fee.discount_percentage}% discount if paid by 31 Jan
                        </span>
                        {fee.discounted_amount && (
                          <p className="text-sm text-green-600 mt-1">
                            Discounted amount: R{parseFloat(fee.discounted_amount).toLocaleString()}
                          </p>
                        )}
                      </div>
                    )}
                    {fee.payment_frequency && (
                      <p className="text-sm text-blue-600 mt-1 capitalize">
                        Payment: {fee.payment_frequency}
                      </p>
                    )}
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-green-600">R{parseFloat(fee.amount).toLocaleString()}</p>
                    {fee.payment_frequency && (
                      <p className="text-sm text-gray-500">{fee.payment_frequency}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Payment Instructions */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Payment Options</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Monthly fees due by 4th of each month (January - December)</li>
              <li>• Quarterly payments available (R3,600 or R4,050)</li>
              <li>• Annual payment with 5% discount if paid by 31 January</li>
              <li>• Family discount: R50 off monthly fee for eldest child if multiple children enrolled</li>
            </ul>
          </div>
        </div>
      )}

      {/* Uniform Items */}
      {uniformItems.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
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
        </div>
      )}

      {/* Toiletries & Supplies */}
      {toiletryItems.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <Package className="w-6 h-6 text-orange-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Annual Toiletries & Supplies</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {toiletryItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 border border-gray-200 rounded">
                <span className="text-gray-800">{item.item_name}</span>
                <span className="font-semibold text-orange-600">R{parseFloat(item.amount).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-orange-50 rounded-lg">
            <p className="text-sm text-orange-700">
              These items are required annually for hygiene and cleaning purposes throughout the year.
            </p>
          </div>
        </div>
      )}

      {/* Banking Details */}
      {feeStructure?.banking_account_name && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <CreditCard className="w-6 h-6 text-purple-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-800">Banking Details</h2>
          </div>
          <div className="space-y-2">
            <p><span className="font-medium">Account Name:</span> {feeStructure.banking_account_name}</p>
            <p><span className="font-medium">Bank:</span> {feeStructure.banking_bank}</p>
            <p><span className="font-medium">Account Number:</span> {feeStructure.banking_account_number}</p>
            <p><span className="font-medium">Branch Code:</span> {feeStructure.banking_branch_code}</p>
          </div>
        </div>
      )}

      {/* Contact Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Phone className="w-6 h-6 text-blue-600 mr-3" />
          <h2 className="text-xl font-semibold text-blue-800">Need More Information?</h2>
        </div>
        <p className="text-blue-700">
          For detailed fee structures, payment options, and additional information, 
          please contact Little Bee Daycare directly.
        </p>
      </div>
    </div>
  )
}

export default LittleBeeFeesStructure

