import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { photos } from '../photos'
import WaveDivider from './WaveDivider'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Bride',
    text: 'Hemanth did my bridal Mehandi and it was absolutely stunning! The intricate patterns were exactly what I dreamed of. Every guest complimented the design. Highly recommend!',
    rating: 5,
    emoji: '👰',
  },
  {
    name: 'Anjali Verma',
    role: 'Engagement Ceremony',
    text: 'The engagement Mehandi was beautiful and lasted for weeks. Hemanth is very professional, patient, and talented. The design was unique and personalized just for me.',
    rating: 5,
    emoji: '💍',
  },
  {
    name: 'Fatima Khan',
    role: 'Eid Celebration',
    text: 'Got festival Mehandi done for Eid and it was perfect! Quick application, beautiful patterns, and the color was so rich and dark. Will definitely book again!',
    rating: 5,
    emoji: '🌙',
  },
]

export default function Clients() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="clients" className="py-20 pb-32 px-4 relative overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${photos.clients}')` }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(58,0,16,0.45)' }} />

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>Happy Clients</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#f5e6c8', fontFamily: 'Georgia, serif' }}>
            What They Say
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #f0c040)' }} />
          <motion.div
            className="mt-6 text-5xl font-bold"
            style={{ color: '#d4a017', fontFamily: 'Georgia, serif' }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            500+ Happy Clients
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(212,160,23,0.35)',
                backdropFilter: 'blur(8px)',
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -6, background: 'rgba(255,255,255,0.15)' }}
            >
              <div className="text-4xl mb-4 text-center">{t.emoji}</div>
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-lg">⭐</span>
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5 italic" style={{ color: '#e8c99a' }}>
                "{t.text}"
              </p>
              <div className="border-t pt-4" style={{ borderColor: 'rgba(212,160,23,0.2)' }}>
                <p className="font-bold text-sm" style={{ color: '#d4a017' }}>{t.name}</p>
                <p className="text-xs" style={{ color: '#c8956c' }}>{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave into Gallery — dark */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,0 640,80 960,40 C1120,20 1280,60 1440,40 L1440,80 L0,80 Z" fill="#3a0010" />
        </svg>
      </div>
    </section>
  )
}
