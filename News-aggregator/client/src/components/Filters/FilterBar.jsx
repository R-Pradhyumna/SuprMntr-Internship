import { useRef, useState, useEffect, useCallback } from 'react'
import { CATEGORIES } from '../../data/categories'

// "Top Headlines" is the default (no category filter)
const TABS = [{ id: '', label: 'Top Headlines' }, ...CATEGORIES]

export default function FilterBar({ activeCategory, onChange }) {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft]   = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  // Detect overflow & update arrow visibility
  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)

    // Auto-scroll active tab into view on mount
    const activeBtn = el.querySelector('[data-active="true"]')
    if (activeBtn) {
      activeBtn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    }

    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, activeCategory])

  const scroll = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 200, behavior: 'smooth' })
  }

  return (
    <div className="border-b border-cream-400 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">

        {/* Left fade + arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
            className="absolute left-0 top-0 bottom-0 z-10 flex items-center pl-2 pr-4
                       bg-gradient-to-r from-cream-100 via-cream-100/90 to-transparent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                 className="text-secondary hover:text-ink transition-colors">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}

        {/* Scrollable tabs */}
        <div ref={scrollRef} className="flex overflow-x-auto hide-scrollbar gap-0">
          {TABS.map(({ label, id }) => {
            const isActive = activeCategory === id
            return (
              <button
                key={id || 'top'}
                data-active={isActive}
                onClick={() => onChange(id)}
                className={`
                  flex-shrink-0 px-4 py-3
                  font-body text-sm font-semibold
                  border-b-2 transition-all duration-150 whitespace-nowrap
                  ${isActive
                    ? 'text-ink border-primary'
                    : 'text-secondary border-transparent hover:text-ink hover:border-cream-500'}
                `}
              >
                {label}
              </button>
            )
          })}
        </div>

        {/* Right fade + arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll(1)}
            aria-label="Scroll right"
            className="absolute right-0 top-0 bottom-0 z-10 flex items-center pr-2 pl-4
                       bg-gradient-to-l from-cream-100 via-cream-100/90 to-transparent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                 className="text-secondary hover:text-ink transition-colors">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        )}

      </div>
    </div>
  )
}
