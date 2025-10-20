import React from 'react'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, Search, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Background decorations */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-amber-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-orange-200 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-yellow-200 rounded-full opacity-25 animate-pulse"></div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* 404 Number */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <div className="text-8xl md:text-9xl font-bold text-transparent bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text leading-none">
              404
            </div>
          </motion.div>

          {/* Bee illustration using emoji */}
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 10 }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse", 
              duration: 2,
              ease: "easeInOut" 
            }}
            className="text-6xl mb-8"
          >
            🐝
          </motion.div>

          {/* Main message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Oops! This page has flown away! 🍯
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-2">
              Looks like our little bee couldn't find what you're looking for.
            </p>
            <p className="text-gray-500">
              The page you're trying to reach might have been moved, deleted, or doesn't exist.
            </p>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
          >
            {/* Home button */}
            <Link to="/">
              <motion.button
                className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-3 group"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Home className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                <span>Back to Home 🏠</span>
              </motion.button>
            </Link>

            {/* Go back button */}
            <motion.button
              onClick={() => window.history.back()}
              className="bg-white text-amber-600 px-8 py-4 rounded-2xl font-semibold text-lg border-2 border-amber-300 hover:bg-amber-50 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-3 group"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300" />
              <span>Go Back ↩️</span>
            </motion.button>
          </motion.div>

          {/* Helpful links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-3xl shadow-2xl p-8 border border-amber-200"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Maybe you're looking for... 🤔
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Quick links */}
              {[
                {
                  title: '🏠 Home Page',
                  description: 'Return to our main page',
                  link: '/',
                  color: 'bg-amber-100 border-amber-200 hover:bg-amber-200'
                },
                {
                  title: '📋 Fee Structures',
                  description: 'View our pricing information',
                  link: '/#fees',
                  color: 'bg-orange-100 border-orange-200 hover:bg-orange-200'
                },
                {
                  title: '📞 Contact Us',
                  description: 'Get in touch with us',
                  link: '/#contact',
                  color: 'bg-green-100 border-green-200 hover:bg-green-200'
                }
              ].map((item, index) => (
                <Link key={index} to={item.link}>
                  <motion.div
                    className={`p-4 rounded-xl border-2 ${item.color} transition-all duration-300 group cursor-pointer`}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Contact info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600 mb-4">Need immediate help? Contact us directly:</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:065 999 2663"
                  className="flex items-center justify-center space-x-2 text-green-600 hover:text-green-700 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">065 999 2663</span>
                </a>
                <a 
                  href="mailto:mogorwane@littlebeedaycare.co.za"
                  className="flex items-center justify-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Search className="w-5 h-5" />
                  <span className="font-medium">mogorwane@littlebeedaycare.co.za</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Fun message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-500 text-sm">
              Don't worry, even busy bees sometimes get lost in the hive! 🍯✨
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFound