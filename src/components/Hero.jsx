import { useEffect, useState } from 'react'
import { Github, Linkedin, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

const ROLES = ['ML Engineer', 'NLP Researcher', 'AI Developer', 'Data Scientist']

function useTypewriter(words) {
  const [idx, setIdx]           = useState(0)
  const [text, setText]         = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[idx]
    let timer

    if (!deleting && text.length < word.length) {
      timer = setTimeout(() => setText(word.slice(0, text.length + 1)), 80)
    } else if (!deleting && text.length === word.length) {
      timer = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), 45)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setIdx((idx + 1) % words.length)
    }

    return () => clearTimeout(timer)
  }, [text, deleting, idx, words])

  return text
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const role = useTypewriter(ROLES)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Mesh radial gradients */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-1/4 left-[20%] w-[500px] h-[500px] rounded-full opacity-[0.18]"
          style={{ background: 'radial-gradient(circle, #7C6EF8 0%, transparent 65%)' }}
        />
        <div
          className="absolute bottom-1/3 right-[18%] w-[380px] h-[380px] rounded-full opacity-[0.10]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 65%)' }}
        />
        <div
          className="absolute top-[55%] left-[50%] -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(ellipse, #A78BFA 0%, transparent 60%)' }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none grid-bg" aria-hidden />

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full text-center">
        {/* Status pill */}
        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lift border border-edge text-sub text-xs font-mono mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-ok animate-pulse" />
          Open to opportunities · Auckland, NZ
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.1)} className="font-display font-bold tracking-tight leading-[1.05] mb-5"
          style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)' }}>
          <span className="text-ink">Sebastian </span>
          <span className="gradient-text">Torres</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div {...fadeUp(0.2)} className="font-mono text-xl md:text-2xl text-sub mb-7 h-8 flex items-center justify-center gap-1">
          <span className="text-brand select-none">&gt;&nbsp;</span>
          <span className="text-ink">{role}</span>
          <span className="w-[2px] h-6 bg-brand animate-blink rounded" />
        </motion.div>

        {/* Bio */}
        <motion.p {...fadeUp(0.3)} className="text-sub text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-11">
          Master of AI student at University of Auckland. I build production ML systems, NLP research pipelines,
          and data-driven applications that solve real problems.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.4)} className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <a href="#projects" className="btn-primary">View My Projects</a>
          {/* Drop your CV PDF in /public/cv.pdf */}
          <a href="cv.pdf" download className="btn-ghost">Download CV</a>
        </motion.div>

        {/* Socials */}
        <motion.div {...fadeUp(0.5)} className="flex items-center justify-center gap-5">
          <a
            href="https://github.com/khy0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-dim hover:text-brand transition-colors duration-200"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/sebastian-torres-651aa4223/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-dim hover:text-brand transition-colors duration-200"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://www.researchgate.net/profile/Sebastian-Torres-83?ev=hdr_xprf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ResearchGate"
            className="text-dim hover:text-brand transition-colors duration-200 font-mono text-xs border border-edge px-2 py-1 rounded-md hover:border-brand/50 leading-none"
          >
            RG
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-dim hover:text-brand transition-colors animate-bounce"
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  )
}
