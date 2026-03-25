import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { photos } from '../photos'
import WaveDivider from './WaveDivider'

const timeline = [
  { year: '2019', title: 'Started the Journey', desc: 'Began learning traditional Mehandi art under master artists in Rajasthan.', emoji: '🌱' },
  { year: '2020', title: 'First Bridal Work', desc: 'Completed first bridal Mehandi assignment, receiving overwhelming appreciation.', emoji: '👰' },
  { year: '2021', title: 'Expanded Services', desc: 'Started offering engagement and festival Mehandi services across the region.', emoji: '📈' },
  { year: '2022', title: '200+ Events', desc: 'Crossed the milestone of 200 events, building a loyal client base.', emoji: '🎯' },
  { year: '2023', title: 'Award Recognition', desc: 'Recognized as a top Mehandi artist in the local community.', emoji: '🏆' },
  { year: '2024', title: '1000+ Events', desc: 'Achieved the landmark of 1000+ events with 500+ happy clients.', emoji: '✨' },
]

const stats = [
  { value: '5+', label: 'Years of Experience', emoji: '📅' },
  { value: '1000+', label: 'Events Covered', emoji: '🎪' },
  { value: '500+', label: 'Happy Clients', emoji: '😊' },
  { value: '100%', label: 'Satisfaction Rate', emoji: '⭐' },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-20 pb-32 px-4 relative overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${photos.experience}')` }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(253,246,227,0.55)' }} />

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#d4a017' }}>The Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold section-title mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Experience & Milestones
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, #d4a017, #800020)' }} />
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="text-center p-5 rounded-2xl card-shadow"
              style={{ background: 'white', border: '1px solid rgba(212,160,23,0.2)' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-3xl mb-2">{stat.emoji}</div>
              <div className="text-3xl font-bold mb-1" style={{ color: '#800020', fontFamily: 'Georgia, serif' }}>{stat.value}</div>
              <div className="text-xs font-medium" style={{ color: '#6b3a2a' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: 'linear-gradient(to bottom, #d4a017, #800020)' }} />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} pl-12 md:pl-0`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              >
                <div
                  className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full flex items-center justify-center text-sm -translate-x-1/2 z-10"
                  style={{ background: 'linear-gradient(135deg, #d4a017, #f0c040)', boxShadow: '0 0 0 4px #fdf6e3' }}
                >
                  {item.emoji}
                </div>
                <div className={`md:w-5/12 ${i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <div className="p-4 rounded-xl card-shadow" style={{ background: 'white', border: '1px solid rgba(212,160,23,0.15)' }}>
                    <span className="text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block" style={{ background: '#800020', color: '#d4a017' }}>
                      {item.year}
                    </span>
                    <h4 className="font-bold text-base mb-1" style={{ color: '#800020' }}>{item.title}</h4>
                    <p className="text-sm" style={{ color: '#6b3a2a' }}>{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave into Clients dark */}
      {/* Wave into Clients — cream */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '80px' }}>
          <path d="M0,40 C320,80 640,0 960,40 C1120,60 1280,20 1440,40 L1440,80 L0,80 Z" fill="#fdf6e3" />
        </svg>
      </div>
    </section>
  )
}
