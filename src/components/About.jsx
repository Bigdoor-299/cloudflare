import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, User } from 'react-feather'
import { aboutContent, siteConfig, educations, experiences } from '../data/portfolio'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const iconMap = { mapPin: MapPin, user: User }

const skills = [
  { name: 'Cinema 4D', level: 9 },
  { name: 'Octane', level: 9 },
  { name: 'After Effects', level: 8 },
  { name: 'Blender', level: 7 },
  { name: 'Maya', level: 6 },
  { name: 'Substance', level: 6 },
]

export default function About() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const leftColRef = useRef(null)
  const rightColRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header — fade up
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Left column staggered items
      if (leftColRef.current) {
        const items = leftColRef.current.querySelectorAll('.about-timeline-item')
        gsap.fromTo(items,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: leftColRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // Right column — slide from right
      gsap.fromTo(rightColRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rightColRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        {/* Header: Avatar + Name + Contact */}
        <div ref={headerRef} className="about-header">
          <div className="about-header-info">
            <h2 className="about-name">{siteConfig.name}</h2>
            <p className="about-name-sub">CAIYIYAO</p>
            <div className="about-meta">
              {aboutContent.contact.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <span key={item.label} className="about-meta-item">
                    {Icon && <Icon size={14} />}
                    {item.label}
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        <hr className="about-divider" />

        {/* Body: Two-column */}
        <div className="about-body">
          {/* Left: Work Experience */}
          <div ref={leftColRef}>
            <h3 className="about-section-title">工作经历</h3>
            <div className="about-timeline-list">
              {experiences.map((exp, i) => (
                <div key={exp.id} className="about-timeline-item">
                  <div className="about-timeline-marker" />
                  <div className="about-timeline-content">
                    <h4 className="about-timeline-title">{exp.company}</h4>
                    <p className="about-timeline-role">{exp.role}</p>
                    <span className="about-timeline-period">{exp.period}</span>
                    <p className="about-timeline-desc">{exp.description}</p>
                    {exp.projects && (
                      <p className="about-timeline-projects">
                        <span className="about-timeline-proj-label">项目：</span>
                        {exp.projects}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education + Skills */}
          <div ref={rightColRef}>
            <h3 className="about-section-title">教育背景</h3>
            <div className="about-edu-list">
              {educations.map((edu) => (
                <div key={edu.id} className="about-edu-item">
                  <div className="about-edu-marker" />
                  <div className="about-edu-content">
                    <h4 className="about-edu-title">{edu.school}</h4>
                    <p className="about-edu-major">{edu.major}</p>
                    <span className="about-edu-period">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="about-section-title" style={{ marginTop: 40 }}>软件技能</h3>
            <div className="about-skills">
              {skills.map((skill) => (
                <div key={skill.name} className="about-skill-row">
                  <span className="about-skill-name">{skill.name}</span>
                  <div className="about-skill-bars">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span key={i} className={`about-skill-bar ${i < skill.level ? 'filled' : ''}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <h3 className="about-section-title" style={{ marginTop: 40 }}>AI 技能</h3>
            <div className="about-ai-list">
              <div className="about-ai-row about-ai-header">
                <span className="about-ai-tool">工具</span>
                <span className="about-ai-desc">应用场景</span>
              </div>
              <div className="about-ai-row">
                <span className="about-ai-tool">Midjourney</span>
                <span className="about-ai-desc">风格帧 / 概念图生成，方向提案</span>
              </div>
              <div className="about-ai-row">
                <span className="about-ai-tool">Stable Diffusion</span>
                <span className="about-ai-desc">ComfyUI 工作流搭建，概念落地与图生图修整</span>
              </div>
              <div className="about-ai-row">
                <span className="about-ai-tool">可灵 / 即梦 / Runway / ...</span>
                <span className="about-ai-desc">静态画面快速动态化，预演评审</span>
              </div>
              <div className="about-ai-row">
                <span className="about-ai-tool">Meshy</span>
                <span className="about-ai-desc">多角度还原 MJ 生图，提升三维模型制作效率</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
