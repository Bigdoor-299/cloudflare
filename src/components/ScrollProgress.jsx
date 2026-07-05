import { useState, useEffect, useRef, useCallback } from 'react'
import './ScrollProgress.css'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const trackRef = useRef(null)
  const idleTimer = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
      setScrolling(true)
      if (idleTimer.current) clearTimeout(idleTimer.current)
      idleTimer.current = setTimeout(() => setScrolling(false), 800)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (idleTimer.current) clearTimeout(idleTimer.current)
    }
  }, [])

  const scrollTo = useCallback((clientY) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: ratio * docHeight, behavior: 'instant' })
    setProgress(ratio * 100)
  }, [])

  const handleMouseDown = useCallback((e) => {
    e.preventDefault()
    setDragging(true)
    scrollTo(e.clientY)
  }, [scrollTo])

  useEffect(() => {
    if (!dragging) return
    const handleMove = (e) => scrollTo(e.clientY)
    const handleTouch = (e) => scrollTo(e.touches[0].clientY)
    const handleUp = () => setDragging(false)
    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseup', handleUp, { passive: true })
    window.addEventListener('touchmove', handleTouch, { passive: true })
    window.addEventListener('touchend', handleUp, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('touchmove', handleTouch)
      window.removeEventListener('touchend', handleUp)
    }
  }, [dragging, scrollTo])

  return (
    <div className={`scroll-progress${dragging ? ' dragging' : ''}`}>
      <div
        className="scroll-progress-track"
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onTouchStart={(e) => { setDragging(true); scrollTo(e.touches[0].clientY) }}
      >
        <div className="scroll-progress-bar" style={{ height: `${progress}%` }} />
        <div className="scroll-progress-thumb" style={{ top: `${progress}%` }} />
      </div>
    </div>
  )
}
