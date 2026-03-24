import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// Gallery items using emoji art as placeholders (replace with real images)
const galleryItems = [
  { id: 1, emoji: '🌸', label: 'Bridal Full Hand', color: '#ffe0e8', accent: '#800020' },
  { id: 2, emoji: '🌿', label: 'Arabic Pattern', color: '#e0f5d0', accent: '#2d6a2d' },
  { id: 3, emoji: '🌺', label: 'Floral Design', color: '#fff0c0', accent: '#8b6914' },
  { id: 4, emoji: '✨', label: 'Glitter Mehandi', color: '#e8e0ff', accent: '#5a2d8b' },
  { id: 5, emoji: '🦚', label: 'Peacock Design', color: '#d0f0ff', accent: '#1a6b8b' },
  { id: 6, emoji: '🌙', label: 'Crescent Pattern', color: '#ffe8d0', accent: '#8b4a14' },
  { id: 7, emoji: '🌹', label: 'Rose Motif', color: '#ffd0d8', accent: '#8b1a2d' },
  { id: 8, emoji: '🦋', label: 'Butterfly Design', color: '#d0ffe8', accent: '#1a8b4a' },
  { id: 9, emoji: '🏵️', label: 'Mandala Art', color: '#fff5d0', accent: '#8b7014' },
]

function GalleryCard({ item, index, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl overflow-hidden cursor-pointer group"
      style={{ background: item.color, aspectRatio: '1', minHeight: '180px' }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ scale: 1.03 }}
      onClick={() => onClick(item)}
    >
      <div className="w-full h-full flex flex-col items-center justify-center p-4">
        <div className="text-6xl mb-2 transition-transform duration-300 group-hover:scale-110">{item.emoji}</div>
        <p className="text-xs font-semibold text-center" style={{ color: item.accent }}>{item.label}</p>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ background: 'rgba(90,0,21,0.75)' }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="text-center">
          <div className="text-3xl mb-2">🔍</div>
          <p className="text-white text-sm font-semibold">{item.label}</p>
          <p className="text-yellow-300 text-xs mt-1">Click to view</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="gallery" className="py-20 px-4" style={{ background: '#fdf6e3' }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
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
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.85)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative rounded-3xl p-12 max-w-sm w-full text-center"
              style={{ background: lightbox.color }}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold cursor-pointer border-none"
                style={{ background: '#800020' }}
                onClick={() => setLightbox(null)}
                aria-label="Close"
              >
                ✕
              </button>
              <div className="text-9xl mb-4">{lightbox.emoji}</div>
              <h3 className="text-xl font-bold" style={{ color: lightbox.accent, fontFamily: 'Georgia, serif' }}>
                {lightbox.label}
              </h3>
              <p className="text-sm mt-2" style={{ color: '#6b3a2a' }}>Hemanth Mehandi Artist</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
