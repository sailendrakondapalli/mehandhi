import { motion } from 'framer-motion'

const WHATSAPP_URL = 'https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service'

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, #25d366, #128c7e)',
        textDecoration: 'none',
        boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Chat on WhatsApp"
      >
        💬
      </motion.span>

      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: '2px solid rgba(37,211,102,0.6)' }}
        animate={{ scale: [1, 1.5, 1.5], opacity: [0.8, 0, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.a>
  )
}
