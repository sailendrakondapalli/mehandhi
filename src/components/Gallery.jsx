import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { photos } from '../photos'
import WaveDivider from './WaveDivider'

const labels = [
  'Bridal Full Hand', 'Arabic Pattern', 'Floral Design',
  'Engagement Mehandi', 'Festival Design', 'Bridal Feet',
  'Party Mehandi', 'Rajasthani Style', 'Indo-Arabic Fusion',
]

const galleryItems = photos.gallery.map((img, i) => ({
  id: i + 1,
  img,
  label: labels[i] || `Design ${i + 1}`,
}))

function GalleryCard({ item, index, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl overflow-hidden cursor-pointer group"
      style={{ aspectRatio: '1' }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ scale: 1.03 }}
      onClick={() => onClick(item)}
    >
      <img
        src={item.img}
        alt={item.label}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'rgba(58,0,16,0.65)' }}
      >
        <div className="text-center">
          <div className="text-3xl mb-2">🔍</div>
          <p className="text-white text-sm font-semibold">{item.label}</p>
          <p className="text-yellow-300 text-xs mt-1">Click to view</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="gallery" className="py-20 pb-32 px-4 relative overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${photos.gallery[0]}')` }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(253,246,227,0.50)' }} />

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>Our Work</p>
          <h2 className="text-4xl md:text-5xl font-bold section-title mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Design Gallery
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #800020)' }} />
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#6b3a2a' }}>
            A glimpse of our finest Mehandi creations
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} onClick={setLightbox} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.92)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative rounded-2xl overflow-hidden max-w-lg w-full"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold cursor-pointer border-none text-lg"
                style={{ background: 'rgba(128,0,32,0.9)' }}
                onClick={() => setLightbox(null)}
                aria-label="Close"
              >
                ✕
              </button>
              <img
                src={lightbox.img}
                alt={lightbox.label}
                className="w-full object-cover rounded-2xl"
                style={{ maxHeight: '80vh' }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-4 text-center"
                style={{ background: 'linear-gradient(to top, rgba(58,0,16,0.9), transparent)' }}
              >
                <p className="text-white font-bold">{lightbox.label}</p>
                <p className="text-yellow-300 text-xs">Hemanth Mehandi Artist</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wave into Contact — cream */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,80 640,0 960,40 C1120,60 1280,20 1440,40 L1440,80 L0,80 Z" fill="#fdf6e3" />
        </svg>
      </div>
    </section>
  )
}
