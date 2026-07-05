import { motion } from 'framer-motion'

const SKILL_GROUPS = [
  {
    label: 'ML & AI',
    icon: '🧠',
    items: [
      'Transformers', 'NLP', 'LLMs', 'RAG Architectures',
      'Computer Vision', 'Multimodal Retrieval', 'RoBERTa', 'PyTorch',
    ],
  },
  {
    label: 'Data Engineering',
    icon: '⚙️',
    items: [
      'Pandas', 'NumPy', 'ETL Pipelines', 'Data Augmentation',
      'Snowflake', 'BigQuery', 'Data Cleaning',
    ],
  },
  {
    label: 'Languages',
    icon: '{}',
    items: ['Python', 'SQL', 'C / C++', 'Java', 'R'],
    isCode: true,
  },
  {
    label: 'MLOps & Cloud',
    icon: '☁',
    items: [
      'Docker', 'Google Cloud Platform', 'Azure',
      'Weights & Biases', 'TensorBoard', 'Git',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 border-t border-edge">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">capabilities</span>
          <h2 className="section-heading">Technical Skills</h2>
          <p className="text-sub max-w-lg text-[15px]">
            End-to-end ML competency from raw data engineering through model training, evaluation, and cloud deployment.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="card p-6 hover:border-brand/25 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className={`text-base leading-none ${group.isCode ? 'font-mono text-brand' : ''}`}>
                  {group.icon}
                </span>
                <h3 className="font-mono text-[11px] text-brand uppercase tracking-widest">{group.label}</h3>
              </div>
              <div className="flex flex-col gap-2.5">
                {group.items.map(skill => (
                  <div key={skill} className="flex items-center gap-2.5 group/skill">
                    <span className="w-1 h-1 rounded-full bg-dim group-hover/skill:bg-brand flex-shrink-0 transition-colors" />
                    <span className="text-sub text-sm group-hover/skill:text-ink transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
