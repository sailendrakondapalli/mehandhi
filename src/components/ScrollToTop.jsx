import { useEffect } from 'react'

// Scrolls to top of page on initial load / full reload
export default function ScrollToTop() {
  useEffect(() => {
    // On mount (page load/reload), go to top
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return null
}
