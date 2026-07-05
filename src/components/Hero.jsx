import { useRef, useCallback, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { heroContent } from '../data/portfolio'
import Eyeball from './Eyeball'
import './Hero.css'

export default function Hero() {
  const cardRef = useRef(null)
  const eyesRef = useRef(null)
  const bodyRef = useRef(null)
  const titleRef = useRef(null)
  const subRef = useRef(null)
  const footerRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollRef = useRef(null)
  const dilateTimer = useRef(null)

  // Opening animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.inOut' } })

      // 1. Card frame + Eyes — immediate, fast, simultaneous
      tl.fromTo(cardRef.current,
        { y: 60, scale: 0.9, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 1.0, ease: 'expo.out' }
      )
      .fromTo(eyesRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0 0)', duration: 1.0, ease: 'power4.inOut' },
        '-=1.0'
      )
      // 2. Body — slide up with fade
      .fromTo(bodyRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )
      // 4. PORTFOLIO — clip-path LTR reveal
      .fromTo(titleRef.current,
        { clipPath: 'inset(0 100% 0 0)', y: 8 },
        { clipPath: 'inset(0 0% 0 0)', y: 0, duration: 0.9, ease: 'power4.inOut' },
        '-=0.3'
      )
      // 5. MOTION DESIGNER
      .fromTo(subRef.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.7, ease: 'power4.inOut' },
        '-=0.5'
      )
      // 6. CAIYIYAO
      .fromTo(footerRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      )
      // 7. CTA
      .fromTo(ctaRef.current,
        { opacity: 0, scale: 0.9, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.4)' },
        '-=0.2'
      )
      // 8. SCROLL indicator
      .fromTo(scrollRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.1'
      )
    }, cardRef)

    return () => ctx.revert()
  }, [])

  const scrollToAbout = useCallback(() => {
    const el = document.getElementById('about')
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 60
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  const setDilate = useCallback((val) => {
    // Debounced dilate to avoid rapid toggles
    if (dilateTimer.current) clearTimeout(dilateTimer.current)
    if (val) {
      document.querySelector('.eyeball-pair')?.classList.add('dilating')
    } else {
      dilateTimer.current = setTimeout(() => {
        document.querySelector('.eyeball-pair')?.classList.remove('dilating')
      }, 150)
    }
  }, [])

  return (
    <section className="hero" id="hero">
      {/* Subtle bg gradient animation */}
      <div className="hero-bg" />

      {/* Floating dots — same as Contact page */}
      <div className="hero-dots" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <span key={i} className={`hero-dot hero-dot-${i % 3}`} />
        ))}
      </div>

      {/* Card */}
      <div ref={cardRef} className="hero-card">
        {/* Eyes header with mask */}
        <div ref={eyesRef} className="hero-card-eyes">
          <Eyeball />
        </div>

        {/* White body */}
        <div ref={bodyRef} className="hero-card-body">
          <h1 ref={titleRef} className="hero-card-title">
            PORTFOLIO
          </h1>
          <p ref={subRef} className="hero-card-sub">
            MOTION DESIGNER
          </p>
          <p ref={footerRef} className="hero-card-footer">
            CAIYIYAO
          </p>
        </div>
      </div>

      {/* CTA */}
      <a
        ref={ctaRef}
        href="#about"
        onClick={(e) => { e.preventDefault(); scrollToAbout() }}
        className="hero-cta"
        onMouseEnter={() => setDilate(true)}
        onMouseLeave={() => setDilate(false)}
      >
        {heroContent.cta}
      </a>

      {/* SCROLL */}
      <div ref={scrollRef} className="hero-scroll">
        <span>SCROLL</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
