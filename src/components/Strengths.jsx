import { motion } from 'framer-motion'
import { strengths } from '../data/portfolio'
import './Strengths.css'

export default function Strengths() {
  return (
    <section className="strengths section" id="strengths">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">EXPERTISE</p>
          <h2 className="section-title">专业能力</h2>
        </motion.div>

        <div className="strengths-grid">
          {strengths.map((item, i) => (
            <motion.div
              key={item.id}
              className="strength-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div className="strength-card-line" />
              <div className="strength-card-number">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="strength-card-title">{item.title}</h3>
              <p className="strength-card-desc">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
