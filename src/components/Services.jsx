import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const WHATSAPP_URL = 'https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service'

const services = [
  {
    emoji: '👰',
    title: 'Bridal Mehandi',
    description: 'Intricate full-hand and feet designs for the bride. Traditional patterns blended with modern motifs for your most special day.',
    color: '#800020',
    bg: 'linear-gradient(135deg, #fff5f7, #ffe0e8)',
  },
  {
    emoji: '💍',
    title: 'Engagement Mehandi',
    description: 'Elegant and romantic designs to celebrate your engagement. Personalized patterns that tell your love story.',
    color: '#6b3a2a',
    bg: 'linear-gradient(135deg, #fff8f0, #ffe8d0)',
  },
  {
    emoji: '🎉',
    title: 'Party Mehandi',
    description: 'Fun and trendy designs perfect for parties and celebrations. Quick application with stunning results.',
    color: '#5a0015',
    bg: 'linear-gradient(135deg, #f5fff0, #e0f5d0)',
  },
  {
    emoji: '🪔',
    title: 'Festival Mehandi',
    description: 'Traditional and festive patterns for Eid, Diwali, Teej and all celebrations. Embrace the spirit of every festival.',
    color: '#800020',
    bg: 'linear-gradient(135deg, #fffbf0, #fff0c0)',
  },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden card-shadow cursor-pointer"
      style={{ background: service.bg }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, boxShadow: '0 12px 40px rgba(107,58,42,0.25)' }}
    >
      <div className="p-6 flex flex-col h-full">
        <div className="text-5xl mb-4 text-center">{service.emoji}</div>
        <h3 className="text-xl font-bold mb-3 text-center" style={{ color: service.color, fontFamily: 'Georgia, serif' }}>
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed mb-6 flex-1 text-center" style={{ color: '#5a3020' }}>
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
    <section id="services" className="py-20 px-4" style={{ background: '#fdf6e3' }}>
      <div className="max-w-6xl mx-auto">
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
    </section>
  )
}
