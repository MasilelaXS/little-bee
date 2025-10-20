import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Downloads from '../components/Downloads'
import Header from '../components/Header'
import Footer from '../components/Footer'

const DownloadsPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-orange-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-amber-800 mb-6">
                Download Center 📥
              </h1>
              <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Access all the forms, documents, and information you need for enrollment 
                and enrollment planning. Everything is available as PDF downloads.
              </p>
            </motion.div>

            {/* Downloads Component */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Downloads showTitle={false} />
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 text-white text-center"
            >
              <h3 className="text-2xl font-bold mb-4">Need Help? 🤝</h3>
              <p className="text-amber-100 mb-6 max-w-2xl mx-auto">
                If you have trouble downloading any documents or need assistance with the forms, 
                don't hesitate to contact us. We're here to help make the enrollment process as smooth as possible.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:065 999 2663"
                  className="bg-white text-amber-600 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50 transition-colors"
                >
                  📞 Call: 065 999 2663
                </a>
                <a 
                  href="mailto:mogorwane@littlebeedaycare.co.za"
                  className="bg-white text-amber-600 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50 transition-colors"
                >
                  ✉️ Email Us
                </a>
              </div>
            </motion.div>

            {/* Quick Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-12 text-center"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/#about"
                  className="bg-white border-2 border-amber-300 text-amber-700 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50 transition-colors"
                >
                  🏠 Back to Home
                </a>
                <a 
                  href="/#contact"
                  className="bg-white border-2 border-amber-300 text-amber-700 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50 transition-colors"
                >
                  📞 Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default DownloadsPage