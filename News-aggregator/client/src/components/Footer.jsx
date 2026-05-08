import { Link } from 'react-router-dom'

const FOOTER_LINKS = ['About', 'Archives', 'Privacy', 'Terms', 'Newsletter']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-cream-400 mt-10 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        {/* Desktop: logo left, links right */}
        <div className="hidden md:flex items-center justify-between">
          <span className="font-headline text-2xl font-semibold text-ink">
            theBrief Editorial
          </span>

          <div className="flex items-center gap-6">
            {FOOTER_LINKS.map((label) => (
              <a
                key={label}
                href="#"
                className="font-body text-xs font-semibold uppercase tracking-wider text-secondary hover:text-primary transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile: centered */}
        <div className="md:hidden flex flex-col items-center gap-4">
          <span className="font-headline text-2xl font-semibold text-ink">
            theBrief
          </span>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((label) => (
              <a
                key={label}
                href="#"
                className="font-body text-xs font-semibold uppercase tracking-wider text-secondary hover:text-primary transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-6 font-body text-2xs text-secondary uppercase tracking-wider text-center md:text-left">
          © {year} theBrief Editorial. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
