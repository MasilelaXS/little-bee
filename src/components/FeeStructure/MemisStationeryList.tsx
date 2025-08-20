import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Palette } from 'lucide-react'

const MemisStationeryList: React.FC = () => {
  const stationeryByGrade = {
    "Grade 1": {
      supplies: [
        "Chair Bag", "Abacus", "Apron (Orange colour)", "Sharpener with closed Container",
        "From 100-pieces Wood puzzles", "Clay for Art and Craft", "1lt yoghurt Container", "24 Stadler Pencils",
        "1*12 Twisters Crayon", "Old Magazine", "3 *2 quire feint and margin counter book", "4 Pritt glue stick",
        "1*12 Pencil Crayon", "20 colour board (Hard)", "4*20 pocket flip file", "1 plastic folder (look like an envelope)",
        "1 Colouring Book 240 pages", "1 *72 Irish and Margin Exercise Book", "8*72 pages Feint margin Exercise Book", "1 Ruler",
        "Story Book", "A4 White Board and Chalk board", "2*2 Quire Quad & Margin Counter Book", "2 * 500 Ream",
        "Scissors (Left or Right)", "Oxford Primary Dictionary", "Watercolour paint set with paintbrushes", "2 Erasers",
        "Markers (washable, set of 10)", "Pharos Klein Woordboek"
      ],
      textbooks: [
        "Platinum Mathematics Grade 1",
        "platinum English home language grade 1",
        "platinum English home language (Reader) grade 1",
        "A re Ṥogeng Thari Mphato 1",
        "Day-by-day Life Skills Grade 1",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Graad 1",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Groot Boek Graad 1"
      ]
    },
    "Grade 2": {
      supplies: [
        "Chair Bag", "Abacus", "Apron (Orange colour)", "Sharpener with closed Container",
        "From 100-pieces Wood puzzles", "Clay for Art and Craft", "1lt yoghurt Container", "24 Stadler Pencils",
        "1*12 Twisters Crayon", "Old Magazine", "3 *2 quire feint and margin counter book", "4 Pritt glue stick",
        "1*12 Pencil Crayon", "20 colour board (Hard)", "4*20 pocket flip file", "1 plastic folder (look like an envelope)",
        "1 Colouring Book 240 pages", "1 *72 Irish and Margin Exercise Book", "8*72 pages Feint margin Exercise Book", "1 Ruler",
        "Story Book", "A4 White Board and Chalk board", "2*2 Quire Quad & Margin Counter Book", "2 * 500 Ream",
        "Scissors (Left or Right)", "Oxford Primary Dictionary", "Watercolour paint set with paintbrushes", "2 Erasers",
        "Markers (washable, set of 10)", "Pharos Klein Woordboek"
      ],
      textbooks: [
        "Platinum English Home language (Reader) grade 2",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Graad 2",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Groot Boek Graad 2",
        "A re Ṥogeng Thari Mphato 2",
        "Platinum Mathematics Grade 2",
        "Platinum English Home language grade 2",
        "Day-by-day Life Skills Grade 2"
      ]
    },
    "Grade 3": {
      supplies: [
        "Chair Bag", "Abacus", "Apron (Orange colour)", "Sharpener with closed Container",
        "From 100-pieces Wood puzzles", "Clay for Art and Craft", "1lt yoghurt Container", "12 Stadler Pencils",
        "1*12 Twisters Crayon", "Old Magazine", "3 *2 quire feint and margin counter book", "4 Pritt glue stick",
        "1*12 Pencil Crayon", "20 colour board (Hard)", "6*20 pocket flip file", "1 plastic folder (look like an envelope)",
        "Markers (washable, set of 10)", "1 *72 Irish and Margin Exercise Book", "8 *72 pages Feint margin Exercise Book", "1 Ruler",
        "Story Book", "A4 White Board and Chalk board", "2*2 Quire Quad & Margin Counter Book", "2 * 500 Ream",
        "Blunt Scissors (Left or Right)", "Oxford Primary Dictionary", "Watercolour paint set with paintbrushes", "2 Erasers",
        "12 Blue pens", "Pharos Klein Woordboek"
      ],
      textbooks: [
        "platinum English home language (Reader) Grade 3",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Graad 3",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Groot Boek Graad 3",
        "A re Ṥogeng Thari Mphato 3",
        "Platinum Mathematics Grade 3",
        "platinum English home language grade 3",
        "Day-by-day Life Skills Grade 3"
      ]
    },
    "Grade 4": {
      supplies: [
        "Chair Bag", "Abacus", "Apron (Orange colour)", "Sharpener with closed Container",
        "From 100-pieces Wood puzzles", "Clay for Art and Craft", "1lt yoghurt Container", "12 Stadler Pencils",
        "1*12 Twisters Crayon", "Old Magazine", "7*2 quire feint and margin counter book", "4 Pritt glue stick",
        "1*12 Pencil Crayon", "20 colour board (Hard)", "6*20 pocket flip file", "1 plastic folder (look like an envelope)",
        "12 Blue pens", "1 *72 Irish and Margin Exercise Book", "11 *72 pages Feint margin Exercise Book", "1 Ruler",
        "Story Book", "A4 White Board and Chalk board", "2*2 Quire Quad & Margin Counter Book", "2 * 500 Ream",
        "Scissors (Left or Right)", "Oxford Primary Dictionary", "Watercolour paint set with paintbrushes", "2 Erasers",
        "Markers (washable, set of 10)", "Pharos Klein Woordboek"
      ],
      textbooks: [
        "Day-by-day Life Skills Grade 4",
        "platinum English home language (Reader) grade 4",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) 4",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Groot Boek Graad 4",
        "A re Ṥogeng Thari Mphato 4",
        "Platinum Mathematics Grade 4",
        "Platinum Natural Science and Technology Grade 4",
        "Platinum Social Science Grade 4",
        "platinum English home language grade 4"
      ]
    },
    "Grade 5": {
      supplies: [
        "Chair Bag", "Abacus", "Apron (Orange colour)", "Sharpener with closed Container",
        "From 100-pieces Wood puzzles", "Clay for Art and Craft", "1lt yoghurt Container", "12 Stadler Pencils",
        "1*12 Twisters Crayon", "Old Magazine", "7*2 quire feint and margin counter book", "4 Pritt glue stick",
        "1*12 Pencil Crayon", "20 colour board (Hard)", "6*20 pocket flip file", "1 plastic folder (look like an envelope)",
        "12 Blue pens", "1 *72 Irish and Margin Exercise Book", "11 *72 pages Feint margin Exercise Book", "1 Ruler",
        "Story Book", "A4 White Board and Chalk board", "2*2 Quire Quad & Margin Counter Book", "2 * 500 Ream",
        "Scissors (Left or Right)", "Oxford Primary Dictionary", "Watercolour paint set with paintbrushes", "2 Erasers",
        "Markers (washable, set of 10)", "Pharos Klein Woordboek"
      ],
      textbooks: [
        "Day-by-day Life Skills Grade 5",
        "Platinum English Home language (Reader) grade 5",
        "Afrikaans Sonder grense (Eerster Addisionale Taal)",
        "Afrikaans Sonder grense (Eerster Addisionale Taal) Groot Boek Graad 5",
        "A re Ṥogeng Thari Mphato 5",
        "Platinum Mathematics Grade 5",
        "Platinum Natural Science and Technology Grade 5",
        "Platinum Social Science Grade 5",
        "Platinum English Home language grade 2"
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
        <h1 className="text-3xl font-bold text-gray-800 mb-2">MEMIS Stationery List 2026</h1>
        <p className="text-gray-600">Motau English Independent School</p>
      </motion.div>

      {/* Important Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded"
      >
        <p className="text-yellow-800 font-medium">
          <strong>N.B.</strong> EACH ITEM MUST BE MARKED INCLUDING CLOTHES. (We don't accept unmarked stationery)
        </p>
        <p className="text-yellow-700 mt-2">
          Cover all the exercise books with paper cover only, we will return them for plastic cover.
        </p>
      </motion.div>

      {/* Grade Lists */}
      {Object.entries(stationeryByGrade).map(([grade, items], index) => (
        <motion.div
          key={grade}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center mb-6">
            <BookOpen className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-800">{grade}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* General Supplies */}
            <div>
              <div className="flex items-center mb-4">
                <Palette className="w-5 h-5 text-purple-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-700">General Supplies</h3>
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

            {/* Textbooks */}
            <div>
              <div className="flex items-center mb-4">
                <BookOpen className="w-5 h-5 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-700">Textbooks</h3>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {items.textbooks.map((book, bookIndex) => (
                  <div
                    key={bookIndex}
                    className="flex items-center p-2 bg-green-50 rounded hover:bg-green-100 transition-colors"
                  >
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700 font-medium">{book}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default MemisStationeryList
