import { useEffect, useRef } from 'react'
import './Eyeball.css'

export default function Eyeball() {
  const leftPupil = useRef(null)
  const rightPupil = useRef(null)
  const target = useRef({ lx: 0, ly: 0, rx: 0, ry: 0 })
  const current = useRef({ lx: 0, ly: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const pupils = [
      { ref: leftPupil, factor: 0.2, key: ['lx', 'ly'] },
      { ref: rightPupil, factor: 0.23, key: ['rx', 'ry'] },
    ]
    const easing = 0.12

    const move = (e) => {
      pupils.forEach(({ ref, factor, key: [kx, ky] }) => {
        const pupil = ref.current
        if (!pupil) return
        const eye = pupil.parentElement
        if (!eye) return
        const rect = eye.getBoundingClientRect()
        const dx = e.clientX - (rect.left + rect.width / 2)
        const dy = e.clientY - (rect.top + rect.height / 2)
        const angle = Math.atan2(dy, dx)
        const maxMove = rect.width * 0.28
        const move = Math.min(maxMove, Math.hypot(dx, dy) * factor)
        target.current[kx] = Math.cos(angle) * move
        target.current[ky] = Math.sin(angle) * move
      })
    }

    const animate = () => {
      const c = current.current
      const t = target.current
      c.lx += (t.lx - c.lx) * easing
      c.ly += (t.ly - c.ly) * easing
      c.rx += (t.rx - c.rx) * easing
      c.ry += (t.ry - c.ry) * easing

      const lp = leftPupil.current
      const rp = rightPupil.current
      if (lp) lp.style.transform = `translate(-50%, -50%) translate(${c.lx}px, ${c.ly}px)`
      if (rp) rp.style.transform = `translate(-50%, -50%) translate(${c.rx}px, ${c.ry}px)`

      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', move, { passive: true })
    requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return (
    <div className="eyeball-pair">
      <div className="eyeball-eye">
        <div ref={leftPupil} className="eyeball-pupil" />
      </div>
      <div className="eyeball-eye">
        <div ref={rightPupil} className="eyeball-pupil" />
      </div>
    </div>
  )
}
