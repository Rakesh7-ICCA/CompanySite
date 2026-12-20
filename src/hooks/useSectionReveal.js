import { useEffect } from 'react'
import gsap from 'gsap'

/**
 * Reveals matched elements individually as each enters the viewport while scrolling.
 * Combines IntersectionObserver with a scroll-position fallback so no content stays hidden.
 */
export function useSectionReveal(containerRef, selector = '[data-reveal]', options = {}) {
  const { y = 26, duration = 0.85, stagger = 0.08, delay = 0, clip = false } = options

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll(selector))
    if (!targets.length) return

    const revealed = new Set()
    const batch = []
    let rafId = 0

    const flushBatch = () => {
      rafId = 0
      if (!batch.length) return
      const items = batch.splice(0, batch.length)
      gsap.fromTo(
        items,
        clip
          ? { y, opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }
          : { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ...(clip ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}),
          duration,
          stagger,
          delay,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: clip ? 'transform,opacity,clipPath' : 'transform,opacity',
        }
      )
    }

    const triggerElement = (el) => {
      if (revealed.has(el)) return
      revealed.add(el)
      batch.push(el)
      if (!rafId) {
        rafId = requestAnimationFrame(flushBatch)
      }
    }

    const isVisibleOrAbove = (el) => {
      const rect = el.getBoundingClientRect()
      return rect.top <= window.innerHeight * 0.92
    }

    const pending = []

    targets.forEach((el) => {
      if (isVisibleOrAbove(el)) {
        triggerElement(el)
      } else {
        gsap.set(
          el,
          clip ? { opacity: 0, y, clipPath: 'inset(8% 0% 0% 0%)' } : { opacity: 0, y }
        )
        pending.push(el)
      }
    })

    if (!pending.length) {
      return () => {
        if (rafId) cancelAnimationFrame(rafId)
        gsap.killTweensOf(targets)
        gsap.set(targets, { clearProps: 'transform,opacity,clipPath' })
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerElement(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    )

    pending.forEach((el) => observer.observe(el))

    const onScroll = () => {
      pending.forEach((el) => {
        if (!revealed.has(el) && isVisibleOrAbove(el)) {
          triggerElement(el)
          observer.unobserve(el)
        }
      })
      if (revealed.size >= targets.length) {
        window.removeEventListener('scroll', onScroll)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      gsap.killTweensOf(targets)
      gsap.set(targets, { clearProps: 'transform,opacity,clipPath' })
    }
  }, [containerRef, selector, y, duration, stagger, delay, clip])
}
