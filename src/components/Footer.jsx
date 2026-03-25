const WHATSAPP_URL = 'https://wa.me/919368892860?text=Hi%20I%20want%20to%20book%20a%20Mehandi%20service'

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden py-12 px-4 text-center"
      style={{ background: '#0d0005', borderTop: '1px solid rgba(212,160,23,0.2)' }}
    >
      {/* Subtle bg */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1200&q=60&fit=crop')` }}
      />
      <div className="relative z-10">
        <div className="text-4xl mb-3">👑</div>
        <p
          className="font-bold text-2xl mb-1 shimmer-gold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Royal HS Mehandi Artist
        </p>
        <p className="text-sm mb-4 italic" style={{ color: 'rgba(200,149,108,0.8)', fontFamily: "'Cormorant Garamond', serif" }}>
          Bringing Tradition to Your Hands
        </p>

        <div className="gold-divider mb-6" />

        <div className="flex justify-center gap-6 mb-6 flex-wrap">
          {[
            { label: '📞 +919368892860', href: 'tel:+919368892860' },
            { label: '📧 hemantsawana467@gmail.com', href: 'mailto:hemantsawana467@gmail.com' },
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              className="text-sm hover:underline transition-colors"
              style={{ color: 'rgba(212,160,23,0.7)', textDecoration: 'none', fontFamily: "'Cormorant Garamond', serif" }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold mb-6"
          style={{ textDecoration: 'none' }}
        >
          💬 Book on WhatsApp
        </a>

        <p className="text-xs" style={{ color: 'rgba(139,90,58,0.6)', fontFamily: "'Cormorant Garamond', serif" }}>
          © {new Date().getFullYear()} Royal HS Mehandi Artist. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
