import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { photos } from '../photos'
import WaveDivider from './WaveDivider'

const WHATSAPP_URL = 'https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service'

const contactInfo = [
  { emoji: '📞', label: 'Phone', value: '+919368892860', href: 'tel:+919368892860' },
  { emoji: '📧', label: 'Email', value: 'hemantsawana467@gmail.com', href: 'mailto:hemantsawana467@gmail.com' },
  { emoji: '📍', label: 'Location', value: 'Available across the region', href: null },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-20 pb-32 px-4 relative overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${photos.contact}')` }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(253,246,227,0.50)' }} />

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold section-title mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Contact Us
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #800020)' }} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Contact cards */}
          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 p-5 rounded-2xl card-shadow"
                style={{ background: 'white', border: '1px solid rgba(212,160,23,0.2)' }}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #800020, #5a0015)' }}
                >
                  {info.emoji}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#d4a017' }}>{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="text-sm font-medium hover:underline" style={{ color: '#800020', textDecoration: 'none' }}>
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium" style={{ color: '#6b3a2a' }}>{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA card */}
          <motion.div
            className="p-8 rounded-3xl text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #800020, #5a0015)' }}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold mb-3" style={{ color: '#d4a017', fontFamily: 'Georgia, serif' }}>
              Book via WhatsApp
            </h3>
            <p className="text-sm mb-6" style={{ color: '#e8c99a' }}>
              The fastest way to book your appointment. Chat with us directly on WhatsApp!
            </p>
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold"
              style={{ textDecoration: 'none' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              💬 Chat on WhatsApp
            </motion.a>
            <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(212,160,23,0.2)' }}>
              <p className="text-xs" style={{ color: '#c8956c' }}>Available Mon–Sun · 9 AM – 8 PM</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave into Footer — dark */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,0 640,80 960,40 C1120,20 1280,60 1440,40 L1440,80 L0,80 Z" fill="#3a0010" />
        </svg>
      </div>
    </section>
  )
}
