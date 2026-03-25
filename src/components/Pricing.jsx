import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import WaveDivider from './WaveDivider'

const p = (name) => `/thousand/${encodeURIComponent(name)}`

const WHATSAPP_BASE = 'https://wa.me/919368892860?text='

const packages = [
  {
    id: 1,
    title: 'All Starting',
    price: '₹300',
    tag: 'Best Value',
    tagColor: '#2d8b4a',
    img: p('WhatsApp Image 2026-03-25 at 1.30.13 PM.jpeg'),
    description: 'Perfect for small occasions and quick applications. Simple yet beautiful patterns for everyday celebrations.',
    includes: [
      'Both hands simple design',
      'Basic floral patterns',
      'Quick 20–30 min application',
      'Natural henna paste',
    ],
    whatsapp: WHATSAPP_BASE + encodeURIComponent('Hi, I want to book All Starting Mehandi package (₹300)'),
  },
  {
    id: 2,
    title: 'Arabic Mehandi',
    price: '₹300',
    tag: 'Popular',
    tagColor: '#8b6914',
    img: p('WhatsApp Image 2026-03-25 at 1.30.14 PM.jpeg'),
    description: 'Elegant Arabic style patterns with bold strokes and floral motifs. Perfect for parties and casual events.',
    includes: [
      'Full Arabic pattern both hands',
      'Bold floral & leaf motifs',
      'Front & back hand design',
      '30–45 min application',
      'Natural dark henna',
    ],
    whatsapp: WHATSAPP_BASE + encodeURIComponent('Hi, I want to book Arabic Mehandi package (₹300)'),
  },
  {
    id: 3,
    title: 'Indian Mehandi',
    price: '₹500',
    tag: 'Trending',
    tagColor: '#800020',
    img: p('WhatsApp Image 2026-03-25 at 1.30.15 PM.jpeg'),
    description: 'Traditional Indian patterns with intricate detailing. Ideal for festivals, engagements and special occasions.',
    includes: [
      'Full hand Indian design',
      'Intricate traditional patterns',
      'Wrist & finger detailing',
      '45–60 min application',
      'Premium dark henna',
      'Feet design optional',
    ],
    whatsapp: WHATSAPP_BASE + encodeURIComponent('Hi, I want to book Indian Mehandi package (₹500)'),
  },
  {
    id: 4,
    title: 'Bridal Mehandi',
    price: '₹3100',
    tag: 'Premium',
    tagColor: '#5a0015',
    img: p('WhatsApp Image 2026-03-25 at 1.30.13 PM.jpeg'),
    description: 'Complete bridal Mehandi experience with full hands, arms and feet. The most elaborate and detailed designs for your wedding day.',
    includes: [
      'Full hands & arms design',
      'Both feet complete design',
      'Groom name hidden in design',
      'Indo-Arabic fusion patterns',
      '3–5 hours application',
      'Premium organic henna',
      'Touch-up service included',
      'Home visit available',
    ],
    whatsapp: WHATSAPP_BASE + encodeURIComponent('Hi, I want to book Bridal Mehandi package (₹3100)'),
  },
]

function PricingCard({ pkg, index }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden card-shadow bg-white cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(107,58,42,0.25)' }}
    >
      {/* Photo */}
      <div className="relative h-48 overflow-hidden" onClick={() => setOpen(!open)}>
        <img
          src={pkg.img}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Tag */}
        <span
          className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: pkg.tagColor }}
        >
          {pkg.tag}
        </span>
        {/* Price badge */}
        <div
          className="absolute top-3 right-3 text-white font-bold text-lg px-3 py-1 rounded-full"
          style={{ background: 'rgba(58,0,16,0.85)' }}
        >
          {pkg.price}
        </div>
      </div>

      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        onClick={() => setOpen(!open)}
      >
        <div>
          <h3 className="text-lg font-bold" style={{ color: '#800020', fontFamily: 'Georgia, serif' }}>
            {pkg.title}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#6b3a2a' }}>Starting at {pkg.price}</p>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-xl"
          style={{ color: '#d4a017' }}
        >
          ▼
        </motion.div>
      </div>

      {/* Expandable details */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5">
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#5a3020' }}>
                {pkg.description}
              </p>

              <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#d4a017' }}>
                What's Included
              </p>
              <ul className="space-y-1.5 mb-5">
                {pkg.includes.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#5a3020' }}>
                    <span style={{ color: '#d4a017', marginTop: '2px' }}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>

              <motion.a
                href={pkg.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm font-semibold w-full"
                style={{ textDecoration: 'none' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                💬 Book This Package on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" className="py-20 pb-32 px-4 relative overflow-hidden" style={{ background: '#fdf6e3' }}>
      {/* Wave top from Services cream */}
      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>Packages & Pricing</p>
          <h2 className="text-4xl md:text-5xl font-bold section-title mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Choose Your Design
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #800020)' }} />
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#6b3a2a' }}>
            Click any package to see details and book instantly on WhatsApp
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <PricingCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>

      {/* Wave into Artist — fill with Artist's cream bg */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,80 640,0 960,40 C1120,60 1280,20 1440,40 L1440,80 L0,80 Z" fill="#fdf6e3" />
        </svg>
      </div>
    </section>
  )
}
