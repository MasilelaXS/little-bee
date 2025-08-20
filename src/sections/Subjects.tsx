import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { BookOpen, Calculator, Sprout, MessageCircle, Baby, Users, Palette, BookMarked, Star, Backpack, Plus, PenTool, GraduationCap, Heart, Brain, Users as UsersIcon, Activity } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'

const Subjects: React.FC = () => {
  const { activeInstitution } = useInstitution()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  const subjectsByGrade = {
    'Grade 1-3': [
      { name: 'English HL', icon: BookOpen, color: 'bg-blue-500' },
      { name: 'Mathematics HL', icon: Calculator, color: 'bg-green-500' },
      { name: 'Life Skills HL', icon: Sprout, color: 'bg-purple-500' },
      { name: 'Afrikaans AL', icon: MessageCircle, color: 'bg-orange-500' }
    ],
    'Grade 4': [
      { name: 'English HL', icon: BookOpen, color: 'bg-blue-500' },
      { name: 'Afrikaans AL/Sepedi AL', icon: MessageCircle, color: 'bg-orange-500' },
      { name: 'Mathematics HL', icon: Calculator, color: 'bg-green-500' },
      { name: 'Life Skills HL', icon: Sprout, color: 'bg-purple-500' },
      { name: 'Natural Sciences and Technology HL', icon: Brain, color: 'bg-red-500' },
      { name: 'Social Sciences HL', icon: UsersIcon, color: 'bg-yellow-500' }
    ]
  }

  const daycarePrograms = {
    'Babies (12-24 months)': [
      { name: 'Sensory Play', icon: Baby, color: 'bg-pink-500' },
      { name: 'Basic Motor Skills', icon: Heart, color: 'bg-blue-500' },
      { name: 'Language Development', icon: MessageCircle, color: 'bg-green-500' },
      { name: 'Social Interaction', icon: Users, color: 'bg-purple-500' }
    ],
    'Toddlers (2-3 years)': [
      { name: 'Creative Arts', icon: Palette, color: 'bg-red-500' },
      { name: 'Early Literacy', icon: BookMarked, color: 'bg-blue-500' },
      { name: 'Number Concepts', icon: Calculator, color: 'bg-green-500' },
      { name: 'Independence Skills', icon: Star, color: 'bg-orange-500' }
    ],
    'Pre-School (4-6 years)': [
      { name: 'School Readiness', icon: Backpack, color: 'bg-blue-500' },
      { name: 'Pre-Mathematics', icon: Plus, color: 'bg-green-500' },
      { name: 'Pre-Reading & Writing', icon: PenTool, color: 'bg-purple-500' },
      { name: 'Life Skills', icon: Sprout, color: 'bg-orange-500' }
    ]
  }

  const learningAreas = [
    {
      title: 'Academic Excellence',
      description: 'Building comprehensive knowledge base and rich vocabulary crucial for reading mastery',
      icon: GraduationCap,
      features: ['Reading comprehension', 'Mathematical concepts', 'Language development', 'Critical thinking']
    },
    {
      title: 'Physical Development',
      description: 'Directed play-based learning and free play for gross and fine motor skills',
      icon: Activity,
      features: ['Gross motor skills', 'Fine motor coordination', 'Physical fitness', 'Healthy lifestyle habits'],
      accent: true
    },
    {
      title: 'Social & Emotional',
      description: 'Developing confidence and independence in a nurturing environment',
      icon: Heart,
      features: ['Emotional intelligence', 'Social interaction', 'Self-confidence', 'Independence']
    }
  ]

  return (
    <section id="subjects" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-amber-800 mb-6">
              {activeInstitution === 'daycare' ? 'Our Early Childhood Programs' : 'Our Academic Curriculum'}
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {activeInstitution === 'daycare' 
                ? "An exceptional Early Childhood Development program designed to prepare your child for any South African or International primary school."
                : "A comprehensive primary education curriculum covering Grades 1-4, building strong foundations for academic success."
              }
            </p>
          </motion.div>
        </motion.div>

        {/* Learning Areas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {learningAreas.map((area, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`bg-white rounded-2xl shadow-xl p-8 border ${area.accent ? 'border-accent-green' : 'border-amber-100'} hover:shadow-2xl transition-shadow duration-300`}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-5xl mb-4 text-center flex justify-center">
                <area.icon className="w-12 h-12 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{area.title}</h3>
              <p className="text-gray-600 text-center mb-6 leading-relaxed">{area.description}</p>
              
              <ul className="space-y-2">
                {area.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className={`w-2 h-2 ${area.accent ? 'bg-accent-green' : 'bg-amber-400'} rounded-full mr-3`}></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Subjects by Grade / Daycare Programs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {Object.entries(activeInstitution === 'daycare' ? daycarePrograms : subjectsByGrade).map(([grade, subjects]) => (
            <motion.div
              key={grade}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100"
            >
              {/* Grade Header */}
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6">
                <h3 className="text-2xl font-bold text-center">{grade}</h3>
                <p className="text-center text-amber-100 mt-2">
                  {activeInstitution === 'daycare' 
                    ? `${subjects.length} Key Areas`
                    : (grade === 'Grade 1-3' ? '4 Core Subjects' : '6 Comprehensive Subjects')
                  }
                </p>
              </div>

              {/* Subjects Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {subjects.map((subject, subjectIndex) => (
                    <motion.div
                      key={subjectIndex}
                      className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors duration-300 group"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className={`w-12 h-12 rounded-lg ${subject.color} flex items-center justify-center text-white text-xl mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        <subject.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm leading-tight">
                          {subject.name}
                        </h4>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Give Your Child the Best Start?</h3>
            <p className="text-amber-100 mb-6 max-w-2xl mx-auto">
              Our comprehensive curriculum ensures your child is academically, physically, 
              and emotionally prepared for their educational journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/assets/pdfs/application-forms-little-bee-2026.pdf"
                target="_blank"
                className="bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Application Form
              </motion.a>
              <motion.button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-amber-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us Today
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Subjects
