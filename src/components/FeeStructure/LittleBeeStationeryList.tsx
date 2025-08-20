import React from 'react'
import { motion } from 'framer-motion'
import { Baby, BookOpen, Palette, Heart } from 'lucide-react'

interface StationeryGroup {
  supplies: string[]
  activities?: string[]
  textbooks?: string[]
}

const LittleBeeStationeryList: React.FC = () => {
  const stationeryByAge: Record<string, StationeryGroup> = {
    "18 months - 3 years": {
      supplies: [
        "Apron (Blue colour)", "Chair Bag", "1 x Box of 24 Crayons", "1 x A4 Drawing Book",
        "2 x Toilet Paper Rolls", "1 x Box of Tissues", "Play Dough", "Wet Wipes",
        "1 x Bottle of Hand Sanitizer", "1 x Lunch Box", "1 x Water Bottle", "Blanket for Nap Time",
        "Change of Clothes (in labeled bag)", "Comfort Item (if needed)"
      ],
      activities: [
        "Sensory Play Materials", "Large Chunky Crayons", "Finger Paints (washable)",
        "Building Blocks", "Simple Puzzles", "Musical Instruments", "Soft Books"
      ]
    },
    "3 - 4 years": {
      supplies: [
        "Apron (Blue colour)", "Chair Bag", "1 x Box of 24 Crayons", "1 x Box of 12 Coloured Pencils",
        "2 x A4 Drawing Books", "1 x Cutting Practice Book", "Blunt Safety Scissors",
        "2 x Glue Sticks", "3 x Toilet Paper Rolls", "2 x Box of Tissues", "Play Dough",
        "Wet Wipes", "1 x Bottle of Hand Sanitizer", "1 x Lunch Box", "1 x Water Bottle",
        "Mat for Rest Time", "Change of Clothes (in labeled bag)"
      ],
      activities: [
        "Pre-writing Practice Books", "Shape Sorting Games", "Counting Bears",
        "Letter Recognition Cards", "Pattern Blocks", "Art Supplies", "Story Books"
      ]
    },
    "4 - 5 years": {
      supplies: [
        "Apron (Blue colour)", "Chair Bag", "1 x Box of 24 Crayons", "1 x Box of 12 Coloured Pencils",
        "6 x HB Pencils", "2 x A4 Drawing Books", "2 x Pre-writing Practice Books",
        "1 x Cutting Practice Book", "Safety Scissors", "3 x Glue Sticks", "1 x Ruler (30cm)",
        "3 x Toilet Paper Rolls", "2 x Box of Tissues", "Play Dough", "Wet Wipes",
        "1 x Bottle of Hand Sanitizer", "1 x Lunch Box", "1 x Water Bottle"
      ],
      activities: [
        "Phonics Workbooks", "Number Practice Books", "Fine Motor Skill Activities",
        "Science Experiment Materials", "Construction Toys", "Educational Games",
        "Reading Preparation Books"
      ]
    },
    "5 - 6 years (Grade R)": {
      supplies: [
        "Apron (Blue colour)", "Chair Bag", "1 x Box of 24 Crayons", "1 x Box of 12 Coloured Pencils",
        "12 x HB Pencils", "2 x Erasers", "1 x Sharpener", "3 x A4 Drawing Books",
        "3 x Pre-writing Practice Books", "2 x Mathematics Workbooks", "2 x Phonics Workbooks",
        "Safety Scissors", "4 x Glue Sticks", "1 x Ruler (30cm)", "1 x Set of Paints with Brushes",
        "4 x Toilet Paper Rolls", "3 x Box of Tissues", "1 x Lunch Box", "1 x Water Bottle"
      ],
      textbooks: [
        "Grade R Mathematics Workbook", "Grade R Phonics and Reading", "Grade R Life Skills",
        "Grade R Creative Arts", "My First Dictionary", "Counting and Numbers Book"
      ]
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center mb-4">
          <Baby className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">Little Bee Stationery List 2026</h1>
        </div>
        <p className="text-gray-600">Early Childhood Development Centre</p>
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded"
      >
        <h3 className="text-blue-800 font-semibold mb-2">Important Notes:</h3>
        <ul className="text-blue-700 space-y-1">
          <li>• <strong>All items must be clearly labeled</strong> with your child's name</li>
          <li>• Please replenish supplies as needed throughout the year</li>
          <li>• Wet wipes and tissues are shared supplies for hygiene purposes</li>
          <li>• Extra clothes should be weather-appropriate and in a labeled bag</li>
          <li>• All art supplies should be washable and non-toxic</li>
        </ul>
      </motion.div>

      {/* Age Group Lists */}
      {Object.entries(stationeryByAge).map(([ageGroup, items], index) => (
        <motion.div
          key={ageGroup}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-6">
            <Heart className="w-6 h-6 text-pink-600 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-800">{ageGroup}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Essential Supplies */}
            <div>
              <div className="flex items-center mb-4">
                <Palette className="w-5 h-5 text-purple-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-700">Essential Supplies</h3>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {items.supplies.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Materials */}
            <div>
              <div className="flex items-center mb-4">
                <BookOpen className="w-5 h-5 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-700">
                  {'textbooks' in items ? 'Textbooks' : 'Learning Activities'}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {('textbooks' in items ? items.textbooks : items.activities)?.map((item: string, itemIndex: number) => (
                  <div
                    key={itemIndex}
                    className={`flex items-center p-2 ${
                      'textbooks' in items ? 'bg-green-50 hover:bg-green-100' : 'bg-yellow-50 hover:bg-yellow-100'
                    } rounded transition-colors`}
                  >
                    <div className={`w-2 h-2 ${
                      'textbooks' in items ? 'bg-green-400' : 'bg-yellow-400'
                    } rounded-full mr-3 flex-shrink-0`}></div>
                    <span className="text-sm text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 text-center"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Need Help?</h3>
        <p className="text-gray-600">
          If you have any questions about the stationery list, please contact our office.
          We're here to help make your child's learning experience amazing!
        </p>
      </motion.div>
    </div>
  )
}

export default LittleBeeStationeryList
