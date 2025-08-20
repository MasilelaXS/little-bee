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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Create mailto link with form data
    const subject = encodeURIComponent('Inquiry from Little Bee Daycare Website')
    const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Child's Age: ${formData.childAge}

Message:
${formData.message}
    `)
    window.location.href = `mailto:mogorwane@littlebeedaycare.co.za?subject=${subject}&body=${body}`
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
                  { name: 'Stationery List', file: 'fees-structure-stationery-2026.pdf' },
                  { name: 'Required Documents', file: 'required-documents-2025.pdf' }
                ].map((doc, index) => (
                  <motion.a
                    key={index}
                    href={`/assets/pdfs/${doc.file}`}
                    target="_blank"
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
            className="bg-white rounded-2xl shadow-xl p-8 border border-amber-100"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="Your phone number"
                  />
                </div>
                
                <div>
                  <label htmlFor="childAge" className="block text-sm font-medium text-gray-700 mb-2">
                    Child's Age
                  </label>
                  <select
                    id="childAge"
                    name="childAge"
                    value={formData.childAge}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select age range</option>
                    <option value="12-18 months">12-18 months</option>
                    <option value="18-24 months">18-24 months</option>
                    <option value="2-3 years">2-3 years</option>
                    <option value="3-4 years">3-4 years</option>
                    <option value="4-5 years">4-5 years</option>
                    <option value="5-6 years">5-6 years</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell us about your needs, questions, or any specific requirements for your child..."
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                We'll get back to you within 24 hours during business days.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
