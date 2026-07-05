import { motion } from 'framer-motion'

const EXPERIENCE = [
  {
    role:     'Machine Learning Intern',
    company:  'ZOZO New Zealand Ltd',
    period:   'Nov 2025 — Feb 2026',
    location: 'Auckland, NZ',
    bullets: [
      'Cleaned and processed large-scale multimodal fashion datasets (300K image-text pairs), engineering custom automated validation scripts to ensure data integrity.',
      'Collaborated with senior ML engineers, product owners, and data architects to align model optimisation metrics with commercial objectives.',
      'Built modular PyTorch evaluation pipelines and utilised TensorBoard to track, log, and analyse model performance variations across test suites.',
    ],
    tech: ['PyTorch', 'TensorBoard', 'Computer Vision', 'Python', 'ETL Pipelines'],
  },
  {
    role:     'Software Engineer',
    company:  'ACSE LTD',
    period:   'Nov 2024 — Jan 2025',
    location: 'Auckland, NZ',
    bullets: [
      'Designed and implemented relational SQL databases, writing optimised queries and indexing procedures to handle structured client information securely.',
      'Developed a secure web portal using HTTPS protocols to provide seamless, real-time data access for external business stakeholders.',
    ],
    tech: ['SQL', 'Database Design', 'Web Development', 'Security'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 border-t border-edge">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">industry</span>
          <h2 className="section-heading">Work Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-[176px] top-2 bottom-2 w-px bg-edge" />

          <div className="flex flex-col gap-14">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
                className="flex flex-col md:flex-row gap-6 md:gap-0"
              >
                {/* Date column */}
                <div className="md:w-[176px] md:pr-8 flex-shrink-0 pt-1">
                  <div className="md:text-right">
                    <p className="font-mono text-[11px] text-sub leading-5">{job.period}</p>
                    <p className="font-mono text-[11px] text-dim">{job.location}</p>
                  </div>
                </div>

                {/* Dot — only visible on md+ where the timeline line shows */}
                <div className="hidden md:block flex-shrink-0 relative mt-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand border-2 border-pg -ml-1.5" />
                </div>

                {/* Content */}
                <div className="md:pl-8 flex-1">
                  <h3 className="font-display font-semibold text-ink text-lg">{job.role}</h3>
                  <p className="text-brand font-mono text-sm mb-5">{job.company}</p>

                  <ul className="flex flex-col gap-3 mb-5">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sub text-sm leading-relaxed">
                        <span className="text-brand mt-1 flex-shrink-0">›</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {job.tech.map(t => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
