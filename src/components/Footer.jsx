import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-edge py-10 px-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Wordmark */}
        <div>
          <p className="font-display font-semibold text-ink">
            Sebastian Torres<span className="text-brand">.</span>
          </p>
          <p className="font-mono text-dim text-xs mt-0.5">ML Engineer · Auckland, NZ</p>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-5">
          <a
            href="mailto:rodolfosebastian@icloud.com"
            aria-label="Email"
            className="text-dim hover:text-brand transition-colors duration-200"
          >
            <Mail size={18} />
          </a>
          <a
            href="https://github.com/khy0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-dim hover:text-brand transition-colors duration-200"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/sebastian-torres-651aa4223/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-dim hover:text-brand transition-colors duration-200"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://www.researchgate.net/profile/Sebastian-Torres-83?ev=hdr_xprf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ResearchGate"
            className="font-mono text-dim text-[10px] border border-edge px-2 py-1 rounded-md hover:text-brand hover:border-brand/50 transition-all duration-200"
          >
            RG
          </a>
        </div>

        <p className="font-mono text-dim text-[10px]">Built with React + Vite</p>
      </div>
    </footer>
  )
}
