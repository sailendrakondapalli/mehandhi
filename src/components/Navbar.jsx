import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Artist', href: '#artist' },
  { label: 'Experience', href: '#experience' },
  { label: 'Clients', href: '#clients' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive('#' + sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40"
      style={{
        background: scrolled
          ? 'rgba(13,0,5,0.97)'
          : 'linear-gradient(to bottom, rgba(13,0,5,0.9), transparent)',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow: scrolled ? '0 2px 30px rgba(0,0,0,0.5), 0 1px 0 rgba(212,160,23,0.2)' : 'none',
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('#hero')}
          className="flex items-center gap-2 cursor-pointer bg-transparent border-none group"
        >
          <span className="text-2xl">👑</span>
          <div className="text-left">
            <div
              className="text-lg font-bold leading-tight shimmer-gold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Royal HS
            </div>
            <div className="text-xs tracking-widest uppercase" style={{ color: 'rgba(212,160,23,0.7)' }}>
              Mehandi Artist
            </div>
          </div>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1 list-none m-0 p-0">
          {navLinks.map(link => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="relative px-4 py-2 text-sm font-medium tracking-wide cursor-pointer bg-transparent border-none transition-all duration-200"
                style={{
                  color: active === link.href ? '#f0c040' : 'rgba(245,230,200,0.8)',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '15px',
                }}
              >
                {link.label}
                {active === link.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #d4a017, #f0c040)' }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Book Now CTA */}
        <a
          href="https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold whatsapp-btn"
          style={{ textDecoration: 'none', fontFamily: "'Cormorant Garamond', serif", fontSize: '15px' }}
        >
          💬 Book Now
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-none p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="block w-6 h-0.5 rounded"
              style={{ background: '#d4a017' }}
              animate={menuOpen
                ? (i === 1 ? { opacity: 0 } : i === 0 ? { rotate: 45, y: 8 } : { rotate: -45, y: -8 })
                : { rotate: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden px-6 pb-6"
            style={{ background: 'rgba(13,0,5,0.98)', borderTop: '1px solid rgba(212,160,23,0.15)' }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <ul className="list-none m-0 p-0 pt-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="w-full text-left py-3 px-2 text-base cursor-pointer bg-transparent border-none border-b"
                    style={{
                      color: active === link.href ? '#f0c040' : 'rgba(245,230,200,0.8)',
                      borderColor: 'rgba(212,160,23,0.1)',
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {active === link.href ? '✦ ' : '  '}{link.label}
                  </button>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-btn flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm font-semibold"
                  style={{ textDecoration: 'none' }}
                >
                  💬 Book Now on WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
