import { motion } from 'framer-motion'

const STATS = [
  { value: '300K',   label: 'image-text pairs\nprocessed at ZOZO' },
  { value: '100%',   label: 'refusal accuracy\nImm. Adviser Agent' },
  { value: '98.8%',  label: 'AI win rate\nPokémon AI · 4,500+ games' },
  { value: '73.3%',  label: 'UAR achieved\nup from 41.4% baseline' },
]

const EDUCATION = [
  {
    abbr: 'MAI',
    degree: 'Master of Artificial Intelligence',
    school: 'University of Auckland',
    period: 'Mar 2026 — Present',
  },
  {
    abbr: 'BE',
    degree: 'BE (Hons) in Computer Systems',
    school: 'University of Auckland',
    period: 'Mar 2022 — Nov 2025',
  },
]

const AWARDS = [
  'COMPSYS 726 Pokémon AI Tournament — Semi-Finalist',
  'COMPSYS 302 — Top 3 Model Performance',
]

const slideIn = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

export default function About() {
  return (
    <section id="about" className="py-28 px-6 border-t border-edge">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

        {/* Left: bio + education */}
        <motion.div {...slideIn}>
          <span className="section-eyebrow">background</span>
          <h2 className="section-heading">About Me</h2>
          <div className="flex flex-col gap-4 text-sub leading-relaxed text-[15px]">
            <p>
              I'm a Master of AI student at the University of Auckland with a background in
              Computer Systems Engineering. My work spans production ML systems, NLP research,
              and end-to-end data pipelines.
            </p>
            <p>
              As a Machine Learning Intern at ZOZO NZ, I worked on large-scale multimodal fashion
              datasets, cleaning 300K image-text pairs and building modular PyTorch evaluation
              pipelines. My academic projects range from clinical NLP classifiers to RAG-based
              advisory agents and competitive AI systems.
            </p>
            <p>
              I'm a New Zealand Permanent Resident with full, unrestricted working rights,
              actively seeking ML engineering opportunities in NZ.
            </p>
          </div>

          {/* Education */}
          <div className="mt-10">
            <h3 className="font-display font-semibold text-ink text-sm mb-5 uppercase tracking-widest text-brand">
              Education
            </h3>
            <div className="flex flex-col gap-5">
              {EDUCATION.map((e, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-brand/10 border border-brand/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-brand text-xs font-mono font-semibold">{e.abbr}</span>
                  </div>
                  <div>
                    <p className="text-ink text-sm font-medium leading-tight">{e.degree}</p>
                    <p className="text-dim text-xs font-mono mt-0.5">{e.school} · {e.period}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Awards */}
            <div className="mt-8 card p-5">
              <p className="font-mono text-[10px] text-brand uppercase tracking-widest mb-3">Awards</p>
              <div className="flex flex-col gap-2">
                {AWARDS.map((a, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-gold text-sm mt-px">★</span>
                    <span className="text-sub text-sm leading-tight">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: stat grid */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="grid grid-cols-2 gap-4"
        >
          {STATS.map((s, i) => (
            <div
              key={i}
              className="card p-6 text-center hover:border-brand/25 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div
                className="font-display font-bold mb-2 gradient-text"
                style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', lineHeight: 1 }}
              >
                {s.value}
              </div>
              <div className="text-dim text-xs font-mono leading-snug whitespace-pre-line">{s.label}</div>
            </div>
          ))}

          {/* Extracurriculars card (spans full width) */}
          <div className="col-span-2 card p-5 hover:border-brand/20 transition-all duration-300">
            <p className="font-mono text-[10px] text-brand uppercase tracking-widest mb-3">Extracurriculars</p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {[
                ['UoA Data Science Club', 'Member'],
                ['IEEE Student Branch', 'Mentor'],
                ['WEB3 UOA', 'Member'],
                ['UoA Chess Club', 'Member'],
              ].map(([org, role], i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-brand/50 flex-shrink-0" />
                  <span className="text-sub text-xs">
                    {org} <span className="text-dim">· {role}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
