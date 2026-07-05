import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { navLinks } from '../data/portfolio'
import './Navbar.css'

const subItems = [
  { label: '礼物设计', href: '#projects' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'KV', href: '#kv' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navLinks.map(l => l.href.slice(1))
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) { setActiveSection(id); break }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = useCallback((href) => {
    const id = href.slice(1)
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [])

  return (
    <motion.nav className={`navbar${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="navbar-inner">
        <div className="nav-links">
          {navLinks.map(link => {
            if (link.label === '作品') {
              return (
                <div
                  key={link.href}
                  className="nav-dropdown-wrapper"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <a
                    href={link.href}
                    className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
                    onClick={(e) => { e.preventDefault() }}
                  >
                    {link.label}
                  </a>
                  {/* Invisible bridge + dropdown */}
                  <div className="nav-dropdown-anchor">
                    {dropdownOpen && (
                      <motion.div
                        className="nav-dropdown"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {subItems.map(sub => (
                          <a
                            key={sub.href}
                            href={sub.href}
                            className="nav-dropdown-item"
                            onClick={(e) => {
                              e.preventDefault()
                              scrollTo(sub.href)
                            }}
                          >
                            {sub.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </div>
              )
            }
            return (
              <a key={link.href} href={link.href} className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}>
                {link.label}
              </a>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
