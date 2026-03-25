import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { photos } from '../photos'
import WaveDivider from './WaveDivider'

const WHATSAPP_URL = 'https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service'

const services = [
  { img: photos.services1, title: 'Bridal Mehandi',     description: 'Intricate full-hand and feet designs for the bride. Traditional patterns blended with modern motifs for your most special day.' },
  { img: photos.services2, title: 'Engagement Mehandi', description: 'Elegant and romantic designs to celebrate your engagement. Personalized patterns that tell your love story.' },
  { img: photos.services3, title: 'Party Mehandi',      description: 'Fun and trendy designs perfect for parties and celebrations. Quick application with stunning results.' },
  { img: photos.services4, title: 'Festival Mehandi',   description: 'Traditional and festive patterns for Eid, Diwali, Teej and all celebrations. Embrace the spirit of every festival.' },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden card-shadow bg-white"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, boxShadow: '0 16px 40px rgba(107,58,42,0.3)' }}
    >
      {/* Photo */}
      <div className="h-48 overflow-hidden">
        <img
          src={service.img}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="p-5 flex flex-col">
        <h3 className="text-xl font-bold mb-2 text-center" style={{ color: '#800020', fontFamily: 'Georgia, serif' }}>
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed mb-5 text-center flex-1" style={{ color: '#5a3020' }}>
          {service.description}
        </p>
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm font-semibold"
          style={{ textDecoration: 'none' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          💬 Book on WhatsApp
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="services" className="py-20 pb-32 px-4 relative overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${photos.services1}')` }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(253,246,227,0.55)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          ref={titleRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-bold section-title mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Our Services
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #800020)' }} />
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#6b3a2a' }}>
            From bridal to festive, we craft every design with passion and precision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>

      {/* Wave into Pricing — fill with Pricing's dark bg */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,0 640,80 960,40 C1120,20 1280,60 1440,40 L1440,80 L0,80 Z" fill="#3a0010" />
        </svg>
      </div>
    </section>
  )
}
