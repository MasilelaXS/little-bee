import React from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Calendar,  AlertCircle, ShoppingBag, Baby } from 'lucide-react'

const LittleBeeFeesStructure: React.FC = () => {
  const feesData = {
    enrollment: {
      newLearners: 1200,
      reRegistration: 1000
    },
    monthlyFees: {
      regular: {
        monthly: 1200,
        annual: 13200,
        discounted: 12540.00,
        quarterly: 3600
      },
      withDiaper: {
        monthly: 1350,
        annual: 14850,
        discounted: 14107.50,
        quarterly: 4050
      }
    },
    bankingDetails: {
      accountName: "LITTLE BEE DAYCARE CRECHE",
      bank: "NEDBANK",
      accountNumber: "125 248 9803",
      branchCode: "198 765",
      accountType: "Current Account"
    },
    uniform: {
      shorts: 150,
      golfShirt: 180,
      jersey: 320,
      tracksuits: 480,
      sunHat: 150,
      socks: 90,
      schoolBag: 220,
      beanie: 200,
      skirt: 150
    },
    uniformBanking: {
      bank: "Capitec",
      accountNumber: "1265210797",
      accountHolder: "RV Motau"
    },
    toiletries: [
      { item: "Hand Soap (500ml)", quantity: 2 },
      { item: "Twin saver Toilet paper", quantity: 18 },
      { item: "Lotion", quantity: "1 @bag" },
      { item: "Wipes", quantity: "@Bag" },
      { item: "Domestos", quantity: 4 },
      { item: "Twin Saver Facial Tissue", quantity: "2 Box" }
    ]
  }

  const importantNotes = [
    "If you have more than one child (biological/legal) in the school, a R50 discount will be given monthly on the eldest child's school fee account only.",
    "COMPULSORY FEES must be paid BEFORE the learner starts school: Registration/Enrolment and 1st month School Fees.",
    "Proof of payment must be emailed to mogorwane@littlebeedaycare.co.za.",
    "Reference when paying fees must be Surname, Initials and Grade (e.g. MOTAU RV G1).",
    "If your account is in arrears by one (1) month, your child will not be allowed to return to school UNTIL ALL FEES ARE PAID UP TO DATE.",
    "You must give the office one (1) month written notice if you withdraw your child from the school.",
    "Please note that the school will not accept November notice for December."
  ]

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">2026 Little Bee Fees Structure</h1>
        <p className="text-gray-600">Little Bee Daycare Creche</p>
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
                <p className="text-lg font-bold text-gray-700">R{feesData.monthlyFees.regular.monthly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Quarterly</h4>
                <p className="text-lg font-bold text-blue-600">R{feesData.monthlyFees.regular.quarterly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Annual</h4>
                <p className="text-lg font-bold text-gray-700">R{feesData.monthlyFees.regular.annual.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-green-800">Discounted Annual</h4>
                <p className="text-lg font-bold text-green-600">R{feesData.monthlyFees.regular.discounted.toLocaleString()}</p>
                <p className="text-xs text-green-600">If paid by 31 Jan</p>
              </div>
            </div>
          </div>
        </div>

        {/* With Diaper Fees */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Grade RRR-R (With Diaper)</h3>
          <div className="bg-amber-50 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <h4 className="font-semibold text-gray-800">Monthly</h4>
                <p className="text-lg font-bold text-gray-700">R{feesData.monthlyFees.withDiaper.monthly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Quarterly</h4>
                <p className="text-lg font-bold text-blue-600">R{feesData.monthlyFees.withDiaper.quarterly.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Annual</h4>
                <p className="text-lg font-bold text-gray-700">R{feesData.monthlyFees.withDiaper.annual.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="font-semibold text-green-800">Discounted Annual</h4>
                <p className="text-lg font-bold text-green-600">R{feesData.monthlyFees.withDiaper.discounted.toLocaleString()}</p>
                <p className="text-xs text-green-600">If paid by 31 Jan</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
          <p className="text-sm text-blue-800 font-medium">
            School fees are paid quarterly or can be paid monthly in advance on or before the 4th of each month (January - December)
          </p>
        </div>
      </motion.div>

      {/* Banking Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Banking Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p><span className="font-semibold">Account Name:</span> {feesData.bankingDetails.accountName}</p>
            <p><span className="font-semibold">Bank:</span> {feesData.bankingDetails.bank}</p>
          </div>
          <div>
            <p><span className="font-semibold">Account Number:</span> {feesData.bankingDetails.accountNumber}</p>
            <p><span className="font-semibold">Branch Code:</span> {feesData.bankingDetails.branchCode}</p>
            <p><span className="font-semibold">Account Type:</span> {feesData.bankingDetails.accountType}</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">
          <p className="text-sm text-yellow-800">
            <span className="font-semibold">Reference Format:</span> Surname, Name of Child, and Grade (e.g., Motau RV G1)
          </p>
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
          <ShoppingBag className="w-6 h-6 text-purple-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">Little Bee Daycare Uniform Prices</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-sm">
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Shorts</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.shorts}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Golf Shirt</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.golfShirt}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Jersey</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.jersey}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Tracksuits</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.tracksuits}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Sun Hat</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.sunHat}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Socks</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.socks}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">School Bag</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.schoolBag}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Beanie</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.beanie}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded">
            <p className="font-semibold">Skirt</p>
            <p className="text-lg font-bold text-gray-700">R{feesData.uniform.skirt}</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-blue-50 rounded">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Uniform Banking:</span> {feesData.uniformBanking.bank} - {feesData.uniformBanking.accountNumber} ({feesData.uniformBanking.accountHolder})
          </p>
          <p className="text-sm text-blue-600 mt-1">Sales Days: Every Saturday of fortnight</p>
          <p className="text-sm text-blue-600">Shoes: Black Sneakers/School Shoes</p>
        </div>
      </motion.div>

      {/* Toiletries List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Creche Toiletries - Yearly List</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {feesData.toiletries.map((item, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="text-gray-800">{item.item}</span>
              <span className="font-semibold text-gray-600">{item.quantity}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-red-50 rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center mb-4">
          <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
          <h2 className="text-xl font-semibold text-red-800">Important Notes</h2>
        </div>
        <ul className="space-y-3">
          {importantNotes.map((note, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-block w-6 h-6 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                {index + 1}
              </span>
              <span className="text-sm text-red-800">{note}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  )
}

export default LittleBeeFeesStructure
