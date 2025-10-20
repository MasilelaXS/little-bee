import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ChevronUp } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-r from-amber-800 to-orange-800 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <img 
                src="/assets/images/logos/logo-desktop.png" 
                alt="Little Bee Daycare" 
                className="h-12 w-auto filter brightness-0 invert"
              />
            </div>
            <p className="text-amber-100 leading-relaxed mb-4">
              Providing a safe, nurturing, and stimulating environment for children 
              aged 12 months to 6 years, preparing them for success in life.
            </p>
            <div className="flex space-x-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-2xl"
              >
                🐝
              </motion.div>
              <span className="text-amber-200 text-sm self-center">
                Where little minds grow big dreams!
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'About Us', id: 'about' },
                { name: 'Our Subjects', id: 'subjects' },
                { name: 'Gallery', id: 'gallery' },
                { name: 'Contact', id: 'contact' }
              ].map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(link.id)
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    className="text-amber-200 hover:text-white transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-amber-300 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-amber-100 text-sm">
                    Mogorwane Village<br />
                    (Lehwelereng Section)<br />
                    Makhuduthamaga, Sekhukhune
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-amber-300 mr-3" />
                <a 
                  href="mailto:mogorwane@littlebeedaycare.co.za" 
                  className="text-amber-100 hover:text-white transition-colors text-sm"
                >
                  mogorwane@littlebeedaycare.co.za
                </a>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-amber-300 mr-3" />
                <div className="text-amber-100 text-sm">
                  <a href="tel:065 999 2663" className="block hover:text-white transition-colors">065 999 2663</a>
                  <a href="tel:083 565 9463" className="block hover:text-white transition-colors">083 565 9463</a>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours & Downloads */}
          <div>
            <h4 className="text-xl font-bold mb-4">Opening Hours</h4>
            <div className="bg-white/10 rounded-lg p-4 mb-4">
              <div className="text-amber-100 text-sm">
                <div className="flex justify-between mb-2">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">06:00 - 18:00</span>
                </div>
                <div className="text-xs text-amber-200">
                  Closed: 15th Dec - New Year
                </div>
              </div>
            </div>
            
            <h5 className="font-semibold mb-2 text-amber-200">Quick Downloads</h5>
            <div className="space-y-1">
              {[
                { name: 'Application Form', file: 'application-forms-little-bee-2026.pdf' },
                { name: 'Stationery List', file: 'fees-structure-stationery-2026.pdf' }
              ].map((doc, index) => (
                <a
                  key={index}
                  href={`/downloads/${doc.file}`}
                  target="_blank"
                  download={doc.file}
                  className="block text-amber-200 hover:text-white transition-colors text-sm"
                >
                  📄 {doc.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-amber-200 text-sm mb-4 md:mb-0">
              <p>© {currentYear} Little Bee Daycare. All rights reserved.</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <a 
                href="https://dannel.co.za" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-amber-200 text-xs hover:text-white transition-colors"
              >
                Designed with ❤️ by Dannel Web Design
              </a>
              
              <motion.button
                onClick={scrollToTop}
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Back to top"
              >
                <ChevronUp className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
