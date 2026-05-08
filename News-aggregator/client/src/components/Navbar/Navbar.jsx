import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar'

import { NAV_CATEGORIES } from '../../data/categories'

const TODAY = new Date().toLocaleDateString('en-US', {
  weekday: 'short',
  month:   'short',
  day:     'numeric',
  year:    'numeric',
})

export default function Navbar({ activeCategory, onCategoryChange }) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-cream-100 border-b border-cream-400">

      {/* ── Main row ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Left: Logo */}
        <Link
          to="/"
          className="font-headline text-2xl font-semibold text-ink tracking-tight shrink-0"
        >
          theBrief
        </Link>

        {/* Center: Desktop nav links */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_CATEGORIES.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => onCategoryChange(id)}
              className={`
                font-body text-sm font-semibold tracking-wide transition-colors duration-150
                ${activeCategory === id
                  ? 'text-primary border-b-2 border-primary pb-0.5'
                  : 'text-neutral hover:text-ink'}
              `}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Right: Search + utilities */}
        <div className="flex items-center gap-3">
          {/* Desktop search */}
          <SearchBar className="hidden md:flex" />

          {/* Mobile search toggle */}
          <button
            className="md:hidden text-neutral hover:text-primary transition-colors"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle search"
          >
            <SearchIcon />
          </button>

          {/* Date — desktop only */}
          <span className="hidden lg:block text-2xs font-body font-semibold text-secondary uppercase tracking-wider whitespace-nowrap">
            {TODAY}
          </span>

          <button
            className="text-neutral hover:text-primary transition-colors"
            aria-label="Calendar"
          >
            <CalendarIcon />
          </button>
          <button
            className="text-neutral hover:text-primary transition-colors"
            aria-label="Account"
          >
            <UserIcon />
          </button>
        </div>
      </div>

      {/* ── Mobile expanded search ── */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1">
          <SearchBar className="w-full" />
        </div>
      )}

      {/* ── Mobile category nav ── */}
      <div className="md:hidden border-t border-cream-400 flex overflow-x-auto hide-scrollbar">
        {NAV_CATEGORIES.map(({ label, id }) => (
          <button
            key={id}
            onClick={() => onCategoryChange(id)}
            className={`
              flex-shrink-0 px-4 py-2.5
              font-body text-2xs font-bold uppercase tracking-widest
              transition-colors duration-150
              ${activeCategory === id
                ? 'text-primary border-b-2 border-primary'
                : 'text-secondary hover:text-ink'}
            `}
          >
            {label}
          </button>
        ))}
      </div>
    </header>
  )
}

/* ── Inline SVG icons ── */

function SearchIcon() {
  return (
    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" strokeLinecap="round" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
    </svg>
  )
}
