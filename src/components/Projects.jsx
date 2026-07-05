import { useRef, useState, useEffect, useCallback, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

const giftVideos = [
  { id: 1, title: '小王子', file: '1.小王子.mp4' },
  { id: 2, title: '狐狸', file: '2.狐狸.mp4' },
  { id: 3, title: '龙', file: '3.龙.mp4' },
  { id: 4, title: '松鼠', file: '4.松鼠.mp4' },
  { id: 5, title: '圣诞', file: '5.圣诞.mp4' },
  { id: 6, title: '夏日海岛', file: '6.夏日海岛.mp4' },
  { id: 7, title: '花车', file: '7.花车.mp4' },
  { id: 8, title: '千纸鹤', file: '8.千纸鹤.mp4' },
]

const gifAnimations = [
  { id: 1, title: 'GIF 01', file: '2.webp' },
  { id: 2, title: 'GIF 02', file: '2 (2).webp' },
  { id: 3, title: 'GIF 03', file: '3.webp' },
  { id: 4, title: 'GIF 04', file: '3 (2).webp' },
  { id: 5, title: 'GIF 05', file: '4.webp' },
  { id: 6, title: 'GIF 06', file: '4 (2).webp' },
]

function VideoCard({ video, index, onLoaded, lazy }) {
  const videoRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const tick = () => {
      if (v.duration) setProgress((v.currentTime / v.duration) * 100)
    }
    v.addEventListener('timeupdate', tick)
    return () => v.removeEventListener('timeupdate', tick)
  }, [])

  const handleEnter = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = 0
    setProgress(0)
    setHovering(true)
    v.play().catch(() => {})
  }, [])

  const handleLeave = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    v.currentTime = 0
    setProgress(0)
    setHovering(false)
    // Force reload to show poster
    v.load()
  }, [])

  return (
    <div className="project-card" data-reveal-card>
      <div
        className="project-card-video"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <video
          ref={videoRef}
          className="project-video"
          src={`/videos/gifts/${video.file}`}
          poster={`/videos/gifts/covers/${video.id}.webp`}
          muted
          playsInline
          preload="none"
          {...(lazy ? { 'data-lazy-video': '' } : { 'data-preload-video': '' })}
          onLoadedData={onLoaded}
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
        />
        {hovering && (
          <div className="project-progress">
            <div className="project-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const [lightboxSrc, setLightboxSrc] = useState(null)
  const [giftsLoading, setGiftsLoading] = useState(true)
  const [showreelLoading, setShowreelLoading] = useState(true)
  const giftsLoadedRef = useRef(0)
  const sectionRef = useRef(null)
  const giftGrid1Ref = useRef(null)
  const giftGrid2Ref = useRef(null)
  const gifSectionRef = useRef(null)
  const showreelRef = useRef(null)
  const kvGridRef = useRef(null)

  // Gift video loaded callback
  const onGiftLoaded = useCallback(() => {
    giftsLoadedRef.current += 1
    if (giftsLoadedRef.current >= 8) setGiftsLoading(false)
  }, [])

  // Fallback timer: hide loading after 2min regardless
  useEffect(() => {
    const t = setTimeout(() => {
      setGiftsLoading(false)
      setShowreelLoading(false)
    }, 120000)
    return () => clearTimeout(t)
  }, [])

  // Batch preloading: only first 4 videos while viewing About
  useEffect(() => {
    let started = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true
          setTimeout(() => {
            const firstGrid = sectionRef.current?.querySelector('.projects-grid')
            if (!firstGrid) return
            const videos = firstGrid.querySelectorAll('[data-preload-video]')
            const BATCH = 2
            const GAP = 800
            for (let i = 0; i < videos.length; i += BATCH) {
              const batch = Array.from(videos).slice(i, i + BATCH)
              setTimeout(() => {
                batch.forEach((el) => el.setAttribute('preload', 'metadata'))
              }, (i / BATCH) * GAP)
            }
          }, 1000)
          observer.disconnect()
        }
      },
      { rootMargin: '300px' }
    )
    const sentinel = sectionRef.current?.querySelector('.projects-grid')
    if (sentinel) observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  // Lazy-load remaining assets on scroll into view
  useEffect(() => {
    const lazyVideos = sectionRef.current?.querySelectorAll('[data-lazy-video]')
    if (!lazyVideos?.length) return

    const observers = []
    lazyVideos.forEach((el) => {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            if (el.tagName === 'VIDEO') {
              el.setAttribute('preload', 'metadata')
            }
            obs.disconnect()
          }
        },
        { rootMargin: '400px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [giftsLoading])  // re-run once gifts loading state settles

  // ScrollTrigger animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger reveal all cards
      const cards = sectionRef.current.querySelectorAll('[data-reveal-card]')
      ScrollTrigger.batch(cards, {
        onEnter: (batch) => {
          gsap.fromTo(batch,
            { opacity: 0, y: 60, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.9, ease: 'power3.out' }
          )
        },
        start: 'top 88%',
      })

      // GIF items stagger
      if (gifSectionRef.current) {
        const gifItems = gifSectionRef.current.querySelectorAll('.gif-item')
        gsap.fromTo(gifItems,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gifSectionRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // KV cards stagger
      if (kvGridRef.current) {
        const kvCards = kvGridRef.current.querySelectorAll('.kv-card')
        gsap.fromTo(kvCards,
          { opacity: 0, y: 50, scale: 0.93 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: kvGridRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="projects section" id="projects" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <motion.div className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">SELECTED WORKS</p>
          <h2 className="section-title">礼物设计</h2>
        </motion.div>
        {giftsLoading && <p className="loading-tip-block">使劲加载中，发呆缓冲一下 <span className="loading-dots"><span>·</span><span>·</span><span>·</span></span></p>}

        <div className="projects-grid projects-grid--4" ref={giftGrid1Ref}>
          {giftVideos.slice(0, 4).map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} onLoaded={onGiftLoaded} />
          ))}
        </div>

        <p className="projects-hint"><span className="hint-hover">hover</span> <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ verticalAlign: 'middle', margin: '0 4px' }}><path d="M4 3L4 16L8 12L11 17.5L14 16.5L10.5 11L15.5 9L4 3Z" fill="var(--accent)" stroke="#111" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round"/></svg></p>

        <div className="projects-grid projects-grid--4" ref={giftGrid2Ref}>
          {giftVideos.slice(4, 8).map((video, i) => (
            <VideoCard key={video.id} video={video} index={i + 4} onLoaded={onGiftLoaded} lazy />
          ))}
        </div>

        {/* GIF Animation Section */}
        <motion.div className="projects-header" style={{ marginTop: 100, marginBottom: 20 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ textAlign: 'center', display: 'block', fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', fontWeight: 700, lineHeight: 1.3 }}><span style={{ color: 'var(--text-secondary)' }}>GIF动画</span><br /><span className="section-note">（头像）</span></h2>
        </motion.div>

        <div className="gif-row" ref={gifSectionRef}>
          {gifAnimations.reduce((pairs, gif, i) => {
            if (i % 2 === 0) {
              pairs.push(
                <div key={`pair-${i}`} className="gif-pair">
                  <img
                    src={`/videos/gifs/${gif.file}`}
                    alt={gif.title}
                    className="gif-item" loading="lazy"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  {gifAnimations[i + 1] && (
                    <img
                      src={`/videos/gifs/${gifAnimations[i + 1].file}`}
                      alt={gifAnimations[i + 1].title}
                      className="gif-item"
                      onContextMenu={(e) => e.preventDefault()}
                    />
                  )}
                </div>
              )
            }
            return pairs
          }, [])}
        </div>

        {/* Showreel Section */}
        <motion.div id="showreel" className="projects-header" style={{ marginTop: 140 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">HIGHLIGHTS</p>
          <h2 className="section-title">Showreel</h2>
        </motion.div>
        {showreelLoading && <p className="loading-tip-block">使劲加载中，发呆缓冲一下 <span className="loading-dots"><span>·</span><span>·</span><span>·</span></span></p>}

        <motion.div className="showreel-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div
            className="showreel-player"
            onClick={(e) => {
              if (e.target.tagName === 'VIDEO') return
              const v = document.getElementById('showreel-video')
              if (!v) return
              if (v.paused) { v.play() } else { v.pause() }
            }}
          >
            <video
              id="showreel-video"
              className="showreel-video"
              src="/videos/showreel.mp4"
              playsInline
              preload="none"
              data-lazy-video
              controlsList="nodownload"
              onContextMenu={(e) => e.preventDefault()}
              onLoadedData={() => setShowreelLoading(false)}
              onLoadedMetadata={(e) => { e.target.volume = 0.5 }}
              onPlay={() => {
                document.getElementById('showreel-play-icon')?.classList.add('hidden')
                document.getElementById('showreel-video')?.setAttribute('controls', '')
              }}
              onPause={() => {
                const v = document.getElementById('showreel-video')
                if (!v || v.seeking) return
                document.getElementById('showreel-play-icon')?.classList.remove('hidden')
                v.removeAttribute('controls')
              }}
              onEnded={() => {
                document.getElementById('showreel-play-icon')?.classList.remove('hidden')
                document.getElementById('showreel-video')?.removeAttribute('controls')
              }}
            />
            <div className="showreel-play-icon" id="showreel-play-icon">
              <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="45" cy="45" r="42" stroke="rgb(184,147,110)" strokeWidth="3" fill="rgba(184,147,110,0.15)" />
                <path d="M36 26L64 45L36 64Z" fill="rgb(184,147,110)" stroke="rgb(184,147,110)" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* KV Section */}
        <motion.div id="kv" className="projects-header" style={{ marginTop: 140 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">KEY VISUAL</p>
          <h2 className="section-title" style={{ marginBottom: 48 }}>KV</h2>
        </motion.div>

        <div className="kv-grid" ref={kvGridRef}>
          {[1, 2].map((num, i) => (
            <div key={num} className="kv-card kv-card--vertical">
              <img className="kv-image" loading="lazy" onContextMenu={(e) => e.preventDefault()} onClick={() => setLightboxSrc(`/images/kv/${num}.jpg`)} src={`/images/kv/${num}.jpg`} alt={`KV ${num}`} />
            </div>
          ))}
          {[3, 4].map((num, i) => (
            <div key={num} className="kv-card kv-card--vertical">
              <img className="kv-image" loading="lazy" onContextMenu={(e) => e.preventDefault()} onClick={() => setLightboxSrc(`/images/kv/${num}.jpg`)} src={`/images/kv/${num}.jpg`} alt={`KV ${num}`} />
            </div>
          ))}
          <div key={5} className="kv-card kv-card--wide">
            <img className="kv-image" loading="lazy" onContextMenu={(e) => e.preventDefault()} onClick={() => setLightboxSrc('/images/kv/5.jpg')} src="/images/kv/5.jpg" alt="KV 5" />
          </div>
        </div>

        {/* Lightbox */}
        {lightboxSrc && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxSrc(null)}
          >
            <motion.img
              className="lightbox-image"
              src={lightboxSrc}
              alt="KV 大图"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              onContextMenu={(e) => e.preventDefault()}
            />
            <button className="lightbox-close" onClick={() => setLightboxSrc(null)} aria-label="关闭">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="white" strokeWidth="2" fill="rgba(0,0,0,0.4)" />
                <path d="M10 10L22 22M22 10L10 22" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
