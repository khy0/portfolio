import { useState } from 'react'
import { Play, X, Github, ExternalLink, ChevronRight, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

// ─── Project data ────────────────────────────────────────────────────────────
// • For video projects: set videoUrl to a YouTube embed URL like
//   "https://www.youtube.com/embed/VIDEO_ID" or a direct .mp4 URL.
// • For the thesis link: set links.thesis to your hosted PDF URL.
// • For GitHub links: set links.github to your repo URL.
// ─────────────────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'immunisation',
    title: 'Immunisation Adviser Agent',
    period: 'Mar 2026 — Jun 2026',
    type: 'Academic · UoA',
    status: 'Complete',
    tagline:
      'RAG-based AI advisor for the NZ Immunisation Handbook with verified hallucination prevention and PII redaction.',
    description:
      'Parsed and vectorised dense unstructured text from the official NZ Immunisation Handbook into a semantic database. Integrated customised PII redaction via local NZ recognisers. Verified 100% refusal accuracy across a 30-question evaluation suite designed to eliminate hallucinated outputs.',
    metric: { value: '100%', label: 'refusal accuracy' },
    tech: ['RAG', 'LLMs', 'Python', 'NLP', 'PII Redaction', 'Semantic Search', 'Vector DB'],
    accentColor: '#7C6EF8',
    hasVideo: true,
    videoUrl: "https://www.youtube.com/embed/-2LrZHyB4Jk?si=RBI9TKZ9zKS7ivWh",         // 🔁 Replace: "https://www.youtube.com/embed/YOUR_ID"
    links: { github: '#' },
  },
  {
    id: 'pokemon',
    title: 'Competitive Pokémon Showdown AI',
    period: 'Aug 2025 — Oct 2025',
    type: 'Academic · COMPSYS 726',
    status: 'Complete',
    tagline:
      'Expert decision system achieving 98.8% win rate across 4,500+ competitive battles. Tournament semi-finalist.',
    description:
      'Translated complex, highly conditional gameplay mechanics into structured feature vectors for a robust rule-based expert system. Evaluated across a large-scale test matrix of 4,500+ simulated games. Placed as tournament semi-finalist in the COMPSYS 726 class competition.',
    metric: { value: '98.8%', label: 'win rate · 4,500+ games' },
    tech: ['Python', 'Expert Systems', 'Feature Engineering', 'Game Theory', 'AI Decision Making'],
    accentColor: '#F59E0B',
    hasVideo: true,
    videoUrl: "https://www.youtube.com/embed/Tx9gSJ6X0JE?si=TZOLTFIyU6j45bgT",         // 🔁 Replace: "https://www.youtube.com/embed/YOUR_ID"
    links: { github: '#' },
  },
  {
    id: 'honours',
    title: 'Data Augmentation and Transcript Generation for Mild Cognitive Impairment',
    period: 'Mar 2025 — Oct 2025',
    type: 'Honours Research · UoA',
    status: 'Complete',
    tagline:
      'RoBERTa-based classifier for MCI detection in clinical transcripts, with major UAR and sensitivity gains.',
    description:
      'Normalised unstructured conversational transcripts from clinical studies, extracting linguistic and phonetic features. Engineered text-based data augmentation pipelines to address severe class imbalance. Fine-tuned a RoBERTa-based model with significant improvements across all evaluation metrics.',
    metric: { value: '73.3%', label: 'UAR (from 41.4% baseline)' },
    statsGrid: [
      { label: 'Unweighted Avg Recall', from: '41.4%', to: '73.3%' },
      { label: 'Model Sensitivity',     from: '12.5%', to: '80.0%' },
    ],
    tech: ['RoBERTa', 'Python', 'Transformers', 'NLP', 'Clinical NLP', 'Data Augmentation'],
    accentColor: '#0EA5E9',
    hasVideo: false,
    hasThesis: true,
    links: { github: '#', thesis: 'https://www.researchgate.net/publication/405051137_Data_Augmentation_and_Transcript_Generation_for_Mild_Cognitive_Impairment' }, // 🔁 Replace thesis '#' with your PDF URL
  },
  {
    id: 'portfolio-opt',
    title: 'ML-Driven Portfolio Optimisation',
    period: 'Mar 2026 — Present',
    type: 'Personal',
    status: 'In Progress',
    tagline:
      'Walk-forward backtesting framework for ML-generated 6–12 month equity market predictions with risk-adjusted metrics.',
    description:
      'Extracted, cleaned, and transformed historical financial equities market data, engineering predictive time-series lag features. Building an automated walk-forward backtesting framework that incorporates transactional friction adjustments and risk metrics to evaluate simulated outperformance safely.',
    metric: { value: '6–12mo', label: 'prediction horizon' },
    tech: ['Python', 'Pandas', 'NumPy', 'Time Series', 'Backtesting', 'Finance ML', 'Feature Engineering'],
    accentColor: '#22C55E',
    hasVideo: false,
    links: { github: '#' },
  },
]

// ─── Video modal ─────────────────────────────────────────────────────────────
function VideoModal({ project, onClose }) {
  const isYouTube = project.videoUrl?.includes('youtube.com') || project.videoUrl?.includes('youtu.be')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(8,8,18,0.96)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-4xl"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 flex items-center gap-2 text-sub hover:text-ink transition-colors text-sm"
        >
          <X size={15} /> Close
        </button>

        <div className="rounded-2xl overflow-hidden aspect-video bg-surface border border-edge">
          {project.videoUrl ? (
            isYouTube ? (
              <iframe
                src={project.videoUrl + '?autoplay=1&rel=0'}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
                title={project.title}
              />
            ) : (
              /* Direct video file */
              <video src={project.videoUrl} controls autoPlay className="w-full h-full object-cover" />
            )
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4">
              <Play size={44} className="text-dim" />
              <p className="text-sub text-sm font-mono">No video URL configured yet</p>
              <p className="text-dim text-xs">Set <code className="text-brand">videoUrl</code> in Projects.jsx</p>
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-sub text-sm font-mono">{project.title}</p>
      </motion.div>
    </motion.div>
  )
}

// ─── Single project card ──────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
        className="card p-7 relative overflow-hidden group hover:border-[color:var(--accent)]/30 hover:-translate-y-1 transition-all duration-300"
        style={{ '--accent': project.accentColor }}
      >
        {/* Giant faded metric watermark */}
        <div
          className="absolute -right-3 -top-2 font-display font-bold select-none pointer-events-none opacity-[0.045] group-hover:opacity-[0.08] transition-opacity duration-500"
          style={{
            fontSize: 'clamp(70px, 11vw, 110px)',
            color: project.accentColor,
            lineHeight: 1,
          }}
          aria-hidden
        >
          {project.metric.value}
        </div>

        {/* Header row */}
        <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            {/* Status badge */}
            <span
              className={`badge text-[10px] px-2.5 py-0.5 ${
                project.status === 'In Progress'
                  ? 'border-gold/40 text-gold bg-gold/8'
                  : 'border-ok/40 text-ok bg-ok/8'
              }`}
            >
              {project.status === 'In Progress' && <Clock size={9} className="inline mr-1" />}
              {project.status}
            </span>
            <span className="badge border-edge text-dim text-[10px] px-2.5 py-0.5">{project.type}</span>
          </div>
          <span className="font-mono text-[10px] text-dim flex-shrink-0 mt-0.5">{project.period}</span>
        </div>

        {/* Title */}
        <h3 className="relative z-10 font-display font-semibold text-ink text-lg mb-2">
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="relative z-10 text-sub text-sm leading-relaxed mb-5">
          {project.tagline}
        </p>

        {/* Primary metric */}
        <div className="relative z-10 flex items-baseline gap-2 mb-4">
          <span className="font-mono font-semibold text-2xl" style={{ color: project.accentColor }}>
            {project.metric.value}
          </span>
          <span className="text-dim text-xs font-mono">{project.metric.label}</span>
        </div>

        {/* Before/after grid (Honours research only) */}
        {project.statsGrid && (
          <div className="relative z-10 grid grid-cols-2 gap-3 mb-5">
            {project.statsGrid.map((s, i) => (
              <div key={i} className="bg-lift rounded-xl p-3.5 border border-edge">
                <p className="text-dim text-[10px] font-mono mb-1.5">{s.label}</p>
                <div className="flex items-center gap-1.5">
                  <span className="text-dim text-xs font-mono">{s.from}</span>
                  <ChevronRight size={9} className="text-dim" />
                  <span className="font-mono text-sm font-semibold" style={{ color: project.accentColor }}>
                    {s.to}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech tags */}
        <div className="relative z-10 flex flex-wrap gap-1.5 mb-6">
          {project.tech.map(t => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="relative z-10 flex items-center gap-3 flex-wrap">
          {project.hasVideo && (
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 text-sm font-mono px-4 py-2 rounded-xl transition-all hover:scale-[1.03] hover:brightness-110"
              style={{
                background: `${project.accentColor}18`,
                color: project.accentColor,
                border: `1px solid ${project.accentColor}35`,
              }}
            >
              <Play size={13} fill="currentColor" />
              Watch Demo
            </button>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-sub hover:text-ink border border-edge px-3 py-2 rounded-xl hover:bg-lift transition-all"
            >
              <Github size={13} /> Code
            </a>
          )}
          {project.hasThesis && (
            <a
              href={project.links.thesis}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs hover:scale-[1.03] transition-all"
              style={{ color: project.accentColor }}
            >
              <ExternalLink size={12} /> Read Paper
            </a>
          )}
        </div>
      </motion.div>

      {showModal && <VideoModal project={project} onClose={() => setShowModal(false)} />}
    </>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 border-t border-edge">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">selected work</span>
          <h2 className="section-heading">Projects</h2>
          <p className="text-sub max-w-xl text-[15px]">
            End-to-end ML systems spanning NLP research, RAG architectures, reinforcement learning, and financial modelling.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
