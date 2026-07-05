import { useState, useCallback, useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MessageCircle, Phone, ArrowUpCircle, Copy, Check } from 'react-feather'
import { siteConfig } from '../data/portfolio'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const [emailPopup, setEmailPopup] = useState(false)
  const [wechatPopup, setWechatPopup] = useState(false)
  const [topPopup, setTopPopup] = useState(false)
  const [phonePopup, setPhonePopup] = useState(false)
  const [copied, setCopied] = useState(false)
  const [wechatCopied, setWechatCopied] = useState(false)
  const [phoneCopied, setPhoneCopied] = useState(false)

  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const iconsRef = useRef(null)
  const footerRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Title — elastic pop entrance
      gsap.fromTo(titleRef.current,
        { opacity: 0, scale: 0.7, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: 'back.out(1.8)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Subtitle + arrow
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Icons — staggered scale reveal
      if (iconsRef.current) {
        const iconLinks = iconsRef.current.querySelectorAll('.contact-social-wrap')
        gsap.fromTo(iconLinks,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: iconsRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // Footer
      gsap.fromTo(footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(siteConfig.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])

  const handleWechatCopy = useCallback(() => {
    navigator.clipboard.writeText(siteConfig.wechat)
    setWechatCopied(true)
    setTimeout(() => setWechatCopied(false), 2000)
  }, [])

  const handlePhoneCopy = useCallback(() => {
    navigator.clipboard.writeText('18202861458')
    setPhoneCopied(true)
    setTimeout(() => setPhoneCopied(false), 2000)
  }, [])

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact-dots" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <span key={i} className={`contact-dot dot-${i % 3}`} />
        ))}
      </div>

      <div className="contact-content">
        <h2 ref={titleRef} className="contact-main-title">
          <span>Thanks for<br />watching</span>
        </h2>

        <p ref={subtitleRef} className="contact-subtitle">
          联系我
          <svg className="contact-arrow" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="26" height="26" rx="13" ry="13" stroke="currentColor" strokeWidth="2.5" fill="none" />
            <path d="M8 10L14 16L20 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>

        <div ref={iconsRef} className="contact-social">
          {/* Email */}
          <div
            className="contact-social-wrap"
            onMouseEnter={() => setEmailPopup(true)}
            onMouseLeave={() => { setEmailPopup(false); setCopied(false) }}
          >
            <span className="contact-social-link" aria-label="Email">
              <Mail size={18} />
            </span>
            {emailPopup && (
              <div className="contact-email-popup">
                <span className="contact-email-popup-text">{siteConfig.email}</span>
                <button className="contact-email-popup-copy" onClick={handleCopy}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            )}
          </div>

          {/* WeChat */}
          <div
            className="contact-social-wrap"
            onMouseEnter={() => setWechatPopup(true)}
            onMouseLeave={() => setWechatPopup(false)}
          >
            <span className="contact-social-link" aria-label="微信">
              <MessageCircle size={18} />
            </span>
            {wechatPopup && (
              <div className="contact-wechat-popup">
                <div className="contact-wechat-qr-frame">
                  <img className="contact-wechat-qr" src="/images/wechat-qr.jpg" alt="微信二维码" width="150" height="150" />
                </div>
                <div className="contact-wechat-account-row">
                  <span className="contact-wechat-account">{siteConfig.wechat}</span>
                  <button className="contact-email-popup-copy" onClick={handleWechatCopy}>
                    {wechatCopied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Phone */}
          <div
            className="contact-social-wrap"
            onMouseEnter={() => setPhonePopup(true)}
            onMouseLeave={() => { setPhonePopup(false); setPhoneCopied(false) }}
          >
            <span className="contact-social-link" aria-label="电话">
              <Phone size={18} />
            </span>
            {phonePopup && (
              <div className="contact-email-popup">
                <span className="contact-email-popup-text">18202861458</span>
                <button className="contact-email-popup-copy" onClick={handlePhoneCopy}>
                  {phoneCopied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            )}
          </div>

          {/* Back to top */}
          <div
            className="contact-social-wrap"
            onMouseEnter={() => setTopPopup(true)}
            onMouseLeave={() => setTopPopup(false)}
          >
            <a href="#top" className="contact-social-link" aria-label="回到顶部">
              <ArrowUpCircle size={18} />
            </a>
            {topPopup && (
              <div className="contact-email-popup">
                <span className="contact-email-popup-text">回到首页</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div ref={footerRef} className="footer">
        &copy; {new Date().getFullYear()}
      </div>
    </section>
  )
}
