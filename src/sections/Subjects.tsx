import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { BookOpen, Calculator, Sprout, MessageCircle, Baby, Users, Palette, BookMarked, Star, Backpack, Plus, PenTool, GraduationCap, Heart, Brain, Activity } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'

interface Subject {
  name: string
  icon: string
  color: string
  description: string
}

interface FeatureArea {
  title: string
  description: string
  icon: string
  features: string[]
  accent?: boolean
}

interface CurriculumData {
  description: string
  programsByAge?: Record<string, Subject[]>
  subjectsByGrade?: Record<string, Subject[]>
  developmentAreas?: FeatureArea[]
  academicFeatures?: FeatureArea[]
}

const Subjects: React.FC = () => {
  const { activeInstitution } = useInstitution()
  const [curriculumData, setCurriculumData] = useState<CurriculumData | null>(null)
  const [loading, setLoading] = useState(true)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  // Set curriculum data based on active institution
  useEffect(() => {
    // Hardcoded curriculum data
    const hardcodedCurriculum = {
      daycare: {
        description: 'An exceptional Early Childhood Development program designed to prepare your child for any South African or International primary school.',
        programsByAge: {
          '0-12 months': [
            { name: 'Infant Care Program', description: 'Specialized care and early sensory development for babies', icon: 'Baby', color: 'bg-pink-400' }
          ],
          '1-2 years': [
            { name: 'Toddler Development', description: 'Motor skills development and basic language introduction', icon: 'Users', color: 'bg-blue-400' }
          ],
          '3-4 years': [
            { name: 'Pre-School Preparation', description: 'Social skills, early literacy, and school readiness', icon: 'GraduationCap', color: 'bg-green-400' }
          ],
          'Grade R': [
            { name: 'Grade R Program', description: 'Comprehensive school readiness program', icon: 'BookOpen', color: 'bg-purple-400' }
          ]
        },
        developmentAreas: [
          {
            title: 'Physical Development',
            description: 'Gross and fine motor skills development through play and activities',
            icon: 'Activity',
            features: [
              'Gross motor skills development',
              'Fine motor coordination',
              'Balance and spatial awareness',
              'Active outdoor play'
            ]
          },
          {
            title: 'Cognitive Development',
            description: 'Problem-solving and critical thinking skills development',
            icon: 'Brain',
            features: [
              'Problem-solving activities',
              'Memory and concentration games',
              'Critical thinking exercises',
              'Creative exploration'
            ]
          },
          {
            title: 'Social & Emotional',
            description: 'Building relationships and emotional intelligence',
            icon: 'Heart',
            features: [
              'Social interaction skills',
              'Emotional regulation',
              'Empathy development',
              'Communication skills'
            ],
            accent: true
          }
        ]
      },
      memis: {
        description: 'A comprehensive primary education curriculum covering Grades 1-5, building strong foundations for academic success.',
        subjectsByGrade: {
          'Grade 1-3': [
            { name: 'English HL', description: 'Home Language - Reading, writing, and communication skills', icon: 'BookOpen', color: 'bg-blue-500' },
            { name: 'Mathematics HL', description: 'Home Language - Number concepts and problem solving', icon: 'Calculator', color: 'bg-red-500' },
            { name: 'Life Skills HL', description: 'Home Language - Social awareness and life preparation', icon: 'Users', color: 'bg-green-500' },
            { name: 'Afrikaans AL', description: 'Additional Language - Second language development', icon: 'MessageCircle', color: 'bg-orange-500' }
          ],
          'Grade 4-5': [
            { name: 'English HL', description: 'Home Language - Advanced reading and literature', icon: 'BookOpen', color: 'bg-blue-500' },
            { name: 'Afrikaans AL/Sepedi AL', description: 'Additional Language - Second language proficiency', icon: 'MessageCircle', color: 'bg-orange-500' },
            { name: 'Mathematics HL', description: 'Home Language - Advanced mathematical concepts', icon: 'Calculator', color: 'bg-red-500' },
            { name: 'Life Skills HL', description: 'Home Language - Personal and social development', icon: 'Users', color: 'bg-green-500' },
            { name: 'Natural Sciences and Technology HL', description: 'Home Language - Scientific inquiry and technology', icon: 'Sprout', color: 'bg-teal-500' },
            { name: 'Social Sciences HL', description: 'Home Language - History and geography studies', icon: 'BookMarked', color: 'bg-purple-500' }
          ]
        },
        academicFeatures: [
          {
            title: 'CAPS Curriculum',
            description: 'Aligned with South African national curriculum standards',
            icon: 'Star',
            features: [
              'Department of Education approved',
              'Grade-appropriate learning outcomes',
              'Continuous assessment methods',
              'Progress tracking and reporting'
            ]
          },
          {
            title: 'Small Classes',
            description: 'Individual attention with optimal teacher-to-student ratios',
            icon: 'Users',
            features: [
              'Maximum 25 learners per class',
              'Individual attention',
              'Differentiated learning',
              'Personalized feedback'
            ]
          },
          {
            title: 'Extra-Curricular',
            description: 'Sports, arts, and cultural development programs',
            icon: 'Palette',
            features: [
              'Sports programs',
              'Arts and crafts',
              'Cultural activities',
              'Leadership development'
            ],
            accent: true
          }
        ]
      }
    }
    
    setLoading(true)
    setTimeout(() => {
      setCurriculumData(hardcodedCurriculum[activeInstitution])
      setLoading(false)
    }, 500) // Small delay to show loading state
  }, [activeInstitution])

  if (loading) {
    return (
      <section className="py-24 bg-gradient-to-b from-purple-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">Loading curriculum...</p>
          </div>
        </div>
      </section>
    )
  }
  
  // Type-safe data access
  const isDaycare = activeInstitution === 'daycare'
  const isMemis = activeInstitution === 'memis'
  
  const subjects = isMemis && curriculumData && 'subjectsByGrade' in curriculumData 
    ? (curriculumData as {subjectsByGrade: Record<string, Subject[]>}).subjectsByGrade || {} 
    : {}
    
  const programs = isDaycare && curriculumData && 'programsByAge' in curriculumData 
    ? (curriculumData as {programsByAge: Record<string, Subject[]>}).programsByAge || {} 
    : {}
    
  const features = curriculumData && 'academicFeatures' in curriculumData 
    ? (curriculumData as {academicFeatures: FeatureArea[]}).academicFeatures || []
    : curriculumData && 'developmentAreas' in curriculumData 
    ? (curriculumData as {developmentAreas: FeatureArea[]}).developmentAreas || []
    : []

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

  // Icon mapping
  const iconMap: Record<string, React.ComponentType<{className?: string}>> = {
    BookOpen, Calculator, Sprout, MessageCircle, Baby, Users, Palette, BookMarked, 
    Star, Backpack, Plus, PenTool, GraduationCap, Heart, Brain, Activity
  }

  const getIcon = (iconName: string) => {
    return iconMap[iconName] || BookOpen
  }

  const contentData = activeInstitution === 'daycare' ? programs : subjects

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
              {curriculumData?.description || 
                (activeInstitution === 'daycare' 
                  ? "An exceptional Early Childhood Development program designed to prepare your child for any South African or International primary school."
                  : "A comprehensive primary education curriculum covering Grades 1-5, building strong foundations for academic success."
                )
              }
            </p>
          </motion.div>
        </motion.div>

        {/* Learning Areas / Features */}
        {features.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {features.map((area: FeatureArea, index: number) => {
              const IconComponent = getIcon(area.icon)
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`bg-white rounded-2xl shadow-xl p-8 border ${area.accent ? 'border-accent-green' : 'border-amber-100'} hover:shadow-2xl transition-shadow duration-300`}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-5xl mb-4 text-center flex justify-center">
                    <IconComponent className="w-12 h-12 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{area.title}</h3>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed">{area.description}</p>
                  
                  <ul className="space-y-2">
                    {area.features.map((feature: string, featureIndex: number) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className={`w-2 h-2 ${area.accent ? 'bg-accent-green' : 'bg-amber-400'} rounded-full mr-3`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* Subjects by Grade / Daycare Programs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {Object.entries(contentData).map(([grade, items]) => (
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
                    ? `${(items as Subject[]).length} Key Areas`
                    : `${(items as Subject[]).length} Subjects`
                  }
                </p>
              </div>

              {/* Subjects Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(items as Subject[]).map((subject: Subject, subjectIndex: number) => {
                    const IconComponent = getIcon(subject.icon)
                    return (
                      <motion.div
                        key={subjectIndex}
                        className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors duration-300 group"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        title={subject.description}
                      >
                        <div className={`w-12 h-12 rounded-lg ${subject.color} flex items-center justify-center text-white text-xl mr-4 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 text-sm leading-tight">
                            {subject.name}
                          </h4>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Information */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <p className="text-gray-600 max-w-2xl mx-auto">
            {activeInstitution === 'daycare' 
              ? "Our programs are designed to meet the developmental needs of each age group, ensuring every child receives age-appropriate learning experiences."
              : "Our curriculum aligns with South African CAPS requirements, ensuring students receive a comprehensive education that prepares them for higher grades."
            }
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Subjects
