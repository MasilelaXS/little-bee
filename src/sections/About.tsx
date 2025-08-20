import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Target, Shield, Users, Star, GraduationCap, BookOpen, UserCheck, Award } from 'lucide-react'
import { useInstitution } from '../contexts/InstitutionContext'
import DocumentSection from '../components/DocumentSection'

const About: React.FC = () => {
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
        staggerChildren: 0.3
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

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-amber-800 mb-6">
              {activeInstitution === 'daycare' 
                ? 'Welcome to Little Bee Daycare'
                : 'Welcome to MEMIS Primary School'
              }
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
          </motion.div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Image */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src="/assets/images/about/about-us.jpg" 
                alt="Children at Little Bee Daycare" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-amber-100"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">4-5</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {activeInstitution === 'daycare' 
                ? 'Nurturing Young Minds Since Day One'
                : 'Building Strong Educational Foundations'
              }
            </h3>
            
            <p className="text-gray-600 leading-relaxed">
              {activeInstitution === 'daycare' 
                ? "Little Bee daycare & Creche is situated in Mogorwane village (Lehwelereng section) within Makhuduthamaga local Municipality in Sekhukhune. We cater for children from 12 months to 6 years of age."
                : "MEMIS Primary School is located in Mogorwane village (Lehwelereng section) within Makhuduthamaga local Municipality in Sekhukhune. We provide quality primary education for Grades 1-4."
              }
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              {activeInstitution === 'daycare' 
                ? "Our curriculum is designed to give each child a challenging education that will unlock their potential and prepare them for any South African or International primary school."
                : "Our academic program is structured to provide a solid foundation in core subjects, ensuring students are well-prepared for their educational journey ahead."
              }
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              {activeInstitution === 'daycare' 
                ? "We have a well-experienced team that has been working together for four to five years, offering stability and providing a safe, nurturing, and stimulating environment—giving our children the best possible start in life."
                : "Our dedicated teaching staff brings years of experience in primary education, creating a supportive learning environment that encourages academic excellence and character development."
              }
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {(activeInstitution === 'daycare' ? [
                { icon: Target, title: 'Play-Based Learning', desc: 'Age-appropriate curriculum', accentColor: 'border-accent-green' },
                { icon: Shield, title: 'Safe Environment', desc: 'Secure and nurturing space' },
                { icon: Users, title: 'Experienced Caregivers', desc: 'Qualified early childhood professionals' },
                { icon: Star, title: 'Individual Growth', desc: 'Personalized attention for each child' }
              ] : [
                { icon: GraduationCap, title: 'Academic Excellence', desc: 'Quality primary education', accentColor: 'border-accent-green' },
                { icon: BookOpen, title: 'Core Subjects', desc: 'Mathematics, English, Life Skills' },
                { icon: UserCheck, title: 'Qualified Teachers', desc: 'Experienced primary educators' },
                { icon: Award, title: 'Character Building', desc: 'Values-based education' }
              ]).map((feature, index) => (
                <motion.div
                  key={index}
                  className={`flex items-start space-x-3 p-4 bg-white rounded-lg shadow-sm border ${feature.accentColor || 'border-amber-100'}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Applications Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <DocumentSection activeInstitution={activeInstitution} />
        </motion.div>
      </div>
    </section>
  )
}

export default About
