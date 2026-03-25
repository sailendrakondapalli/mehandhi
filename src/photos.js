// All local photos from public/photos folder
const p = (name) => `/photos/${encodeURIComponent(name)}`

export const photos = {
  hero:       p('WhatsApp Image 2026-03-25 at 1.01.55 PM.jpeg'),
  services1:  p('WhatsApp Image 2026-03-25 at 1.01.56 PM.jpeg'),
  services2:  p('WhatsApp Image 2026-03-25 at 1.01.57 PM (1).jpeg'),
  services3:  p('WhatsApp Image 2026-03-25 at 1.01.57 PM (2).jpeg'),
  services4:  p('WhatsApp Image 2026-03-25 at 1.01.57 PM.jpeg'),
  artist:     p('WhatsApp Image 2026-03-25 at 1.01.58 PM (1).jpeg'),
  experience: p('WhatsApp Image 2026-03-25 at 1.01.58 PM (2).jpeg'),
  clients:    p('WhatsApp Image 2026-03-25 at 1.01.58 PM.jpeg'),
  contact:    p('WhatsApp Image 2026-03-25 at 1.01.59 PM.jpeg'),
  intro:      p('WhatsApp Image 2026-03-25 at 1.01.59 PM (1).jpeg'),
  gallery: [
    p('WhatsApp Image 2026-03-25 at 1.02.00 PM (1).jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.02.00 PM.jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.02.01 PM.jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.02.10 PM.jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.02.16 PM.jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.01.55 PM.jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.01.56 PM.jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.01.57 PM (1).jpeg'),
    p('WhatsApp Image 2026-03-25 at 1.01.57 PM (2).jpeg'),
  ],
}
