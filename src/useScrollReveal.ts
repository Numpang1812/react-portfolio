import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    // Section boxes stay still while the content inside animates.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('reveal-visible', entry.isIntersecting)
      }
    }, { rootMargin: '-100px 0px -24px 0px' })

    for (const section of document.querySelectorAll('.page-content > .portfolio-section')) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])
}
