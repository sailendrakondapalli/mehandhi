export default function Footer() {
  return (
    <footer className="py-8 px-4 text-center" style={{ background: '#3a0010', borderTop: '1px solid rgba(212,160,23,0.2)' }}>
      <p className="text-2xl mb-2">🌿</p>
      <p className="font-bold text-base mb-1" style={{ color: '#d4a017', fontFamily: 'Georgia, serif' }}>
        Hemanth Mehandi Artist
      </p>
      <p className="text-xs mb-4" style={{ color: '#c8956c' }}>Bringing Tradition to Your Hands</p>
      <p className="text-xs" style={{ color: '#8b5a3a' }}>
        © {new Date().getFullYear()} Hemanth Mehandi Artist. All rights reserved.
      </p>
    </footer>
  )
}
