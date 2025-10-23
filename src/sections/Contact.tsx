import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const Contact: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    childAge: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch('https://littlebeedaycare.co.za/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          childAge: formData.childAge,
          message: formData.message
        })
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: result.data.confirmation || 'Thank you! We\'ll get back to you soon.'
        })
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          childAge: '',
          message: ''
        })
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'Something went wrong. Please try again.'
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      })
      console.error('Contact form error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-800 mb-6">
            Get in Touch
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to give your child the best start in life? Contact us today to learn more 
            about our programs or schedule a visit to our daycare.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
              
              {/* Contact Cards */}
              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    title: 'Email Us',
                    info: 'mogorwane@littlebeedaycare.co.za',
                    action: 'mailto:mogorwane@littlebeedaycare.co.za',
                    color: 'bg-accent-green'
                  },
                  {
                    icon: Phone,
                    title: 'Call Us',
                    info: '065 999 2663',
                    action: 'tel:065 999 2663',
                    color: 'bg-green-500'
                  },
                  {
                    icon: Phone,
                    title: 'Alternative Number',
                    info: '083 565 9463',
                    action: 'tel:083 565 9463',
                    color: 'bg-purple-500'
                  }
                ].map((contact, index) => (
                  <motion.a
                    key={index}
                    href={contact.action}
                    className="flex items-center p-4 bg-white rounded-xl shadow-lg border border-amber-100 hover:shadow-xl transition-all duration-300 group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`w-12 h-12 rounded-lg ${contact.color} flex items-center justify-center text-white text-xl mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <contact.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{contact.title}</h4>
                      <p className="text-gray-600">{contact.info}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Location & Hours */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 text-white">
              <h4 className="text-xl font-bold mb-4 flex items-center">
                📍 Location & Hours
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-amber-100 text-sm">LOCATION</p>
                  <p className="font-medium">
                    Mogorwane Village (Lehwelereng Section)<br />
                    Makhuduthamaga Local Municipality<br />
                    Sekhukhune, South Africa
                  </p>
                </div>
                <div>
                  <p className="text-amber-100 text-sm">OPERATING HOURS</p>
                  <p className="font-medium">
                    Monday - Friday: 06:00 - 18:00<br />
                    Closed: 15th December - New Year
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Downloads */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-amber-100">
              <h4 className="text-xl font-bold text-gray-800 mb-4">📋 Quick Downloads</h4>
              <div className="space-y-2">
                {[
                  { name: '2026 Application Form', file: 'application-forms-little-bee-2026.pdf' },
                  { name: 'Stationery List', file: 'FEES STRUCTURE AND STATIONERY 2026 LITTLE BEE.pdf' },
                  { name: 'Required Documents', file: 'required-documents-2026.pdf' }
                ].map((doc, index) => (
                  <motion.a
                    key={index}
                    href={`/downloads/${doc.file}`}
                    target="_blank"
                    download={doc.file}
                    className="flex items-center p-2 hover:bg-amber-50 rounded-lg transition-colors group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MapPin className="w-4 h-4 text-amber-600 mr-2" />
                    <span className="text-sm text-gray-700 group-hover:text-amber-800 transition-colors">{doc.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative"
          >
            {/* Background decoration */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-200 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-200 rounded-full opacity-30 animate-bounce"></div>
            
            <div className="relative bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 border border-amber-200">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mb-4 shadow-lg">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Let's Start the Journey! 🌟</h3>
                <p className="text-gray-600">Tell us about your little one and we'll help you find the perfect program</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step indicator */}
                <div className="flex items-center justify-center mb-8">
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3].map((step, index) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                          index === 0 ? 'bg-amber-500 text-white' : 'bg-gray-200 text-gray-500'
                        }`}>
                          {step}
                        </div>
                        {index < 2 && <div className="w-8 h-1 bg-gray-200 mx-1"></div>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Parent Info Section */}
                <motion.div 
                  className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    👨‍👩‍👧‍👦 Parent/Guardian Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-amber-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 bg-amber-50/50 hover:bg-white"
                        placeholder="e.g. Sarah Johnson"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-amber-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 bg-amber-50/50 hover:bg-white"
                        placeholder="sarah@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label htmlFor="phone" className="block text-sm font-medium text-amber-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 bg-amber-50/50 hover:bg-white"
                      placeholder="065 999 2663"
                    />
                  </div>
                </motion.div>

                {/* Child Info Section */}
                <motion.div 
                  className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    🧒 About Your Little One
                  </h4>
                  <div className="space-y-2">
                    <label htmlFor="childAge" className="block text-sm font-medium text-orange-700">
                      Child's Age Group
                    </label>
                    <select
                      id="childAge"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 bg-orange-50/50 hover:bg-white"
                    >
                      <option value="">🤔 Select your child's age...</option>
                      <option value="0-12 months">🍼 0-12 months (Infant)</option>
                      <option value="12-18 months">👶 12-18 months (Young Toddler)</option>
                      <option value="18-24 months">🚶 18-24 months (Active Toddler)</option>
                      <option value="2-3 years">🎈 2-3 years (Pre-schooler)</option>
                      <option value="3-4 years">🎨 3-4 years (Creative Explorer)</option>
                      <option value="4-5 years">📚 4-5 years (School Ready)</option>
                      <option value="5-6 years">🎓 5-6 years (Grade R)</option>
                    </select>
                  </div>
                </motion.div>

                {/* Message Section */}
                <motion.div 
                  className="bg-white rounded-2xl p-6 shadow-lg border border-green-100"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    💭 Tell Us More
                  </h4>
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-green-700">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 resize-none bg-green-50/50 hover:bg-white"
                      placeholder="What would you like to know? Are you looking for specific programs, have questions about enrollment, or want to schedule a visit? We're here to help! 😊"
                    ></textarea>
                  </div>
                </motion.div>

                {/* Submit Status Messages */}
                {submitStatus.type && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl border-2 ${
                      submitStatus.type === 'success' 
                        ? 'bg-green-50 border-green-200 text-green-800' 
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">
                        {submitStatus.type === 'success' ? '✅' : '❌'}
                      </span>
                      <p className="font-medium">{submitStatus.message}</p>
                    </div>
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-3 group ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed transform-none' 
                      : 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white hover:from-amber-600 hover:via-orange-600 hover:to-red-600 transform hover:-translate-y-1'
                  }`}
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending Message... ✈️</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                      <span>Send Our Message! 🚀</span>
                    </>
                  )}
                </motion.button>

                {/* Fun fact */}
                {!submitStatus.type && (
                  <div className="text-center bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4 mt-6">
                    <p className="text-sm text-purple-700 font-medium">
                      ⚡ Fun Fact: We typically respond within 24 hours during business hours!
                    </p>
                    <p className="text-xs text-purple-600 mt-1">
                      Can't wait? Call us directly at 065 999 2663 📞
                    </p>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
