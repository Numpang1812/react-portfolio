import { useEffect, useLayoutEffect, useRef } from 'react'

export function usePortfolioScroll() {
  const page = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    // A direct link can load before React has mounted its target section.
    const target = document.getElementById(window.location.hash.slice(1))
    if (target && page.current?.contains(target)) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    const content = page.current
    if (!content) return

    let previousPosition = window.scrollY
    let direction = 0
    let settleTimer: ReturnType<typeof setTimeout> | undefined
    const supportsScrollEnd = 'onscrollend' in document

    const settle = () => {
      const viewport = document.documentElement
      const inset = parseFloat(getComputedStyle(viewport).scrollPaddingTop) || 0
      const visibleHeight = viewport.clientHeight - inset

      for (const section of content.children) {
        const distance = (section.getBoundingClientRect().top - inset) * direction
        if (distance <= 2 || distance > visibleHeight * 0.45) continue

        // A swipe past the midpoint of a single-screen section can finish
        // the move. Longer sections only settle close to the boundary.
        const current = direction > 0 ? section.previousElementSibling : section
        const fillsOneScreen = current && current.getBoundingClientRect().height <= visibleHeight + 2
        if (fillsOneScreen || distance <= Math.min(140, visibleHeight * 0.2)) {
          section.scrollIntoView({ block: 'start' })
          break
        }
      }
    }

    const scheduleSettle = () => {
      clearTimeout(settleTimer)
      settleTimer = setTimeout(settle, 180)
    }

    const trackScroll = () => {
      const position = window.scrollY
      if (position === previousPosition) return

      direction = Math.sign(position - previousPosition)
      previousPosition = position

      // A new scroll cancels any pending adjustment from the previous gesture.
      clearTimeout(settleTimer)
      if (!supportsScrollEnd) scheduleSettle()
    }

    window.addEventListener('scroll', trackScroll, { passive: true })
    if (supportsScrollEnd) document.addEventListener('scrollend', scheduleSettle)
    return () => {
      window.removeEventListener('scroll', trackScroll)
      document.removeEventListener('scrollend', scheduleSettle)
      clearTimeout(settleTimer)
    }
  }, [])

  return page
}
