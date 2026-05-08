import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ className = '' }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    setQuery('')
  }

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center ${className}`}>
      <div className="relative flex items-center">
        {/* Search icon */}
        <svg
          className="absolute left-3 w-3.5 h-3.5 text-secondary pointer-events-none"
          fill="none" stroke="currentColor" strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the Brief..."
          className="
            pl-9 pr-4 py-1.5 w-52
            bg-cream-200 border border-cream-400
            rounded-full text-sm font-body text-ink
            placeholder:text-secondary
            focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary
            transition-all duration-200
          "
        />
      </div>
    </form>
  )
}
