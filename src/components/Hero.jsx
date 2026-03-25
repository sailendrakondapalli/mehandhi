import { motion } from 'framer-motion'
import { photos } from '../photos'
import WaveDivider from './WaveDivider'

const WHATSAPP_URL = 'https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pb-24">
      {/* Full background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${photos.hero}')` }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(58,0,16,0.35)' }} />


      {/* Floating decorative elements */}
      {['🌸', '✨', '🌿', '💫', '🌺'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl select-none pointer-events-none"
          style={{
            top: `${15 + i * 15}%`,
            left: i % 2 === 0 ? `${5 + i * 3}%` : undefined,
            right: i % 2 !== 0 ? `${5 + i * 3}%` : undefined,
            opacity: 0.5,
          }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl mb-4"
        >
          🌿
        </motion.div>

        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
          style={{ color: '#d4a017', fontFamily: 'Georgia, serif', textShadow: '2px 2px 8px rgba(0,0,0,0.6)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hemanth Mehandi Artist
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl mb-3 font-light"
          style={{ color: '#f5e6c8', letterSpacing: '0.05em', textShadow: '1px 1px 4px rgba(0,0,0,0.5)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Bringing Tradition to Your Hands
        </motion.p>

        <motion.p
          className="text-base md:text-lg mb-10 max-w-xl mx-auto"
          style={{ color: '#e8c99a', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Exquisite Mehandi designs crafted with love and tradition for your most special moments
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold"
            style={{ textDecoration: 'none' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>💬</span> Book Now on WhatsApp
          </motion.a>

          <motion.button
            onClick={() => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold border-2 cursor-pointer bg-transparent"
            style={{ borderColor: '#d4a017', color: '#d4a017' }}
            whileHover={{ scale: 1.05, background: 'rgba(212,160,23,0.15)' }}
            whileTap={{ scale: 0.97 }}
          >
            <span>🖼️</span> View Gallery
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {[
            { value: '5+', label: 'Years Experience' },
            { value: '500+', label: 'Happy Clients' },
            { value: '1000+', label: 'Events Covered' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold" style={{ color: '#d4a017', textShadow: '1px 1px 4px rgba(0,0,0,0.5)' }}>{stat.value}</div>
              <div className="text-xs md:text-sm" style={{ color: '#f5e6c8' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2" style={{ borderColor: '#d4a017' }}>
          <div className="w-1 h-3 rounded-full" style={{ background: '#d4a017' }} />
        </div>
      </motion.div>

      {/* Wave into Services — fill with Services bg color */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,80 640,0 960,40 C1120,60 1280,20 1440,40 L1440,80 L0,80 Z" fill="#fdf6e3" />
        </svg>
      </div>
    </section>
  )
}
