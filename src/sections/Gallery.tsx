import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Palette, Users, BookOpen, Star, X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    { thumb: '/assets/images/gallery/thumb-1.jpg', full: '/assets/images/gallery/full-1.jpeg', title: 'Pyjama Party Fun' },
    { thumb: '/assets/images/gallery/thumb-2.jpg', full: '/assets/images/gallery/full-2.jpeg', title: 'Learning Together' },
    { thumb: '/assets/images/gallery/thumb-3.jpg', full: '/assets/images/gallery/full-3.jpeg', title: 'Creative Activities' },
    { thumb: '/assets/images/gallery/thumb-4.jpg', full: '/assets/images/gallery/full-4.jpeg', title: 'Outdoor Play' },
    { thumb: '/assets/images/gallery/thumb-5.jpg', full: '/assets/images/gallery/full-5.jpeg', title: 'Group Activities' },
    { thumb: '/assets/images/gallery/thumb-6.jpg', full: '/assets/images/gallery/full-6.jpeg', title: 'Educational Games' },
    { thumb: '/assets/images/gallery/thumb-7.jpg', full: '/assets/images/gallery/full-7.jpeg', title: 'Friendship Moments' },
    { thumb: '/assets/images/gallery/thumb-8.jpg', full: '/assets/images/gallery/full-8.jpeg', title: 'Happy Children' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-amber-50 to-white">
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
            Our Happy Moments
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-8"></div>
        </motion.div>

        {/* Featured Event */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white text-center mb-12"
        >
          <p className="text-white text-lg">
            Take a peek into the joyful daily life at Little Bee Daycare, where learning meets fun 
            and every moment is filled with discovery and friendship.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.thumb}
                alt={image.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white font-semibold text-sm mb-2">{image.title}</h4>
                  <div className="flex items-center text-white/80 text-xs">
                    <Star className="w-4 h-4 mr-1" />
                    Click to view
                  </div>
                </div>
              </div>

              {/* Bee decoration */}
              <motion.div
                className="absolute top-2 right-2 text-2xl opacity-0 group-hover:opacity-100"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🐝
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Activities Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: Palette, 
              title: 'Creative Arts', 
              desc: 'Expressing creativity through art, crafts, and imaginative play' 
            },
            { 
              icon: Users, 
              title: 'Physical Activities', 
              desc: 'Outdoor play and sports to develop motor skills and stay healthy' 
            },
            { 
              icon: BookOpen, 
              title: 'Educational Fun', 
              desc: 'Learning through play with interactive games and storytelling' 
            }
          ].map((activity, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center border border-amber-100"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-4xl mb-4 flex justify-center">
                <activity.icon className="w-10 h-10 text-amber-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">{activity.title}</h4>
              <p className="text-gray-600 leading-relaxed">{activity.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl max-h-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[selectedImage].full}
                alt={galleryImages[selectedImage].title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image Title */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/50 text-white p-4 rounded-lg">
                <h3 className="text-xl font-semibold">{galleryImages[selectedImage].title}</h3>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(selectedImage > 0 ? selectedImage - 1 : galleryImages.length - 1)
                }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(selectedImage < galleryImages.length - 1 ? selectedImage + 1 : 0)
                }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
