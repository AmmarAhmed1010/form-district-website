import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

export function usePageMotion(dialog) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.9,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
      })
      lenisRef.current = lenis
      if (document.querySelector('dialog[open]')) lenis.stop()

      const tick = time => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)

      const onAnchor = event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
        if (!link || link.target || link.hasAttribute('download')) return
        const hash = link.getAttribute('href')
        const target = hash && document.getElementById(hash.slice(1))
        if (!target) return
        event.preventDefault()
        if (window.location.hash !== hash) window.history.pushState(null, '', hash)
        lenis.scrollTo(target, {
          lerp: 0.075,
          onComplete: () => {
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
            target.focus({ preventScroll: true })
          },
        })
      }
      document.addEventListener('click', onAnchor)

      gsap.utils.toArray('.section-heading h2, .philosophy h2, .closing h2').forEach(heading => {
        gsap.fromTo(heading, { y: 18, opacity: 0.85 }, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
        })
      })

      gsap.utils.toArray('.product-image').forEach(card => {
        const image = card.querySelector('img')
        gsap.fromTo(image, { clipPath: 'inset(0 0 8% 0)', opacity: 0.9 }, {
          clipPath: 'inset(0 0 0% 0)',
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: card, start: 'top 94%', once: true },
        })
      })

      let active = true
      document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh() })

      return () => {
        active = false
        document.removeEventListener('click', onAnchor)
        gsap.ticker.remove(tick)
        lenis.off('scroll', ScrollTrigger.update)
        lenis.destroy()
        lenisRef.current = null
      }
    })

    return () => media.revert()
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (dialog) lenis.stop()
    else lenis.start()
  }, [dialog])
}


