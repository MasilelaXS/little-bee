import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { BookOpen, Calculator, Sprout, MessageCircle, Baby, Users, Palette, BookMarked, Star, Backpack, Plus, PenTool, GraduationCap, Heart, Brain, Activity } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'
import dataService from '../data/dataService'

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

const Subjects: React.FC = () => {
  const { activeInstitution } = useInstitution()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  // Get curriculum data from data service
  const curriculumData = dataService.getCurriculum(activeInstitution)
  
  // Type-safe data access
  const isDaycare = activeInstitution === 'daycare'
  const isMemis = activeInstitution === 'memis'
  
  const subjects = isMemis && curriculumData?.data && 'subjectsByGrade' in curriculumData.data 
    ? (curriculumData.data as {subjectsByGrade: Record<string, Subject[]>}).subjectsByGrade || {} 
    : {}
    
  const programs = isDaycare && curriculumData?.data && 'programsByAge' in curriculumData.data 
    ? (curriculumData.data as {programsByAge: Record<string, Subject[]>}).programsByAge || {} 
    : {}
    
  const features = curriculumData?.data && 'academicFeatures' in curriculumData.data 
    ? (curriculumData.data as {academicFeatures: FeatureArea[]}).academicFeatures || []
    : curriculumData?.data && 'developmentAreas' in curriculumData.data 
    ? (curriculumData.data as {developmentAreas: FeatureArea[]}).developmentAreas || []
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
              {curriculumData?.data.description || 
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
