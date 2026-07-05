import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#projects',   label: 'Projects' },
  { href: '#experience', label: 'Experience' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-pg/80 backdrop-blur-xl border-b border-edge' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display font-semibold text-lg text-ink hover:text-brand transition-colors">
          ST<span className="text-brand">.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm text-sub hover:text-ink transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <a
            href="mailto:rodolfosebastian@icloud.com"
            className="text-sm px-4 py-2 rounded-lg border border-brand/30 text-brand bg-brand/5 hover:bg-brand/15 transition-all duration-200"
          >
            Contact
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-sub hover:text-ink transition-colors"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-surface border-b border-edge px-6 py-5 flex flex-col gap-5">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-sm text-sub hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="mailto:rodolfosebastian@icloud.com"
            className="text-sm text-brand"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </header>
  )
}
