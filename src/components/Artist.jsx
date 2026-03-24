import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const specializations = [
  'Bridal Mehandi', 'Arabic Patterns', 'Indo-Arabic Fusion',
  'Rajasthani Style', 'Moroccan Designs', 'Floral Patterns'
]

export default function Artist() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="artist" className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #5a0015 0%, #800020 100%)' }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>Meet The Artist</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#f5e6c8', fontFamily: 'Georgia, serif' }}>
            About Hemanth
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #f0c040)' }} />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Artist photo placeholder */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div
              className="w-56 h-56 md:w-72 md:h-72 rounded-full flex items-center justify-center text-8xl"
              style={{
                background: 'linear-gradient(135deg, #d4a017, #f0c040)',
                boxShadow: '0 0 0 6px rgba(212,160,23,0.3), 0 0 0 12px rgba(212,160,23,0.1)',
              }}
            >
              👨‍🎨
            </div>
          </motion.div>

          {/* Artist info */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#d4a017', fontFamily: 'Georgia, serif' }}>
              Hemanth Sawana
            </h3>
            <p className="text-base mb-1 font-medium" style={{ color: '#f0c040' }}>Professional Mehandi Artist</p>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-2xl">⭐</span>
              <span className="font-bold text-lg" style={{ color: '#d4a017' }}>5+ Years</span>
              <span style={{ color: '#e8c99a' }}>of Experience</span>
            </div>

            <p className="text-base leading-relaxed mb-6" style={{ color: '#e8c99a' }}>
              With over 5 years of dedicated practice, Hemanth has mastered the ancient art of Mehandi, 
              blending traditional Indian patterns with contemporary designs. His passion for this art form 
              began in childhood, inspired by the rich cultural heritage of Rajasthan. Every design he creates 
              is a unique story told through intricate patterns and natural henna.
            </p>

            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: '#d4a017' }}>Specializations</p>
              <div className="flex flex-wrap gap-2">
                {specializations.map(spec => (
                  <span
                    key={spec}
                    className="px-3 py-1 rounded-full text-sm font-medium"
                    style={{ background: 'rgba(212,160,23,0.2)', color: '#f0c040', border: '1px solid rgba(212,160,23,0.4)' }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '5+', label: 'Years Exp.' },
                { value: '500+', label: 'Clients' },
                { value: '1000+', label: 'Events' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="text-center p-3 rounded-xl"
                  style={{ background: 'rgba(212,160,23,0.15)', border: '1px solid rgba(212,160,23,0.3)' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-2xl font-bold" style={{ color: '#d4a017' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: '#e8c99a' }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
