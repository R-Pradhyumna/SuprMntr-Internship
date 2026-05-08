export default function Pagination({ page, totalPages, onPageChange }) {
  if (!totalPages || totalPages <= 1) return null

  // Build visible page numbers
  const pages = buildPageNumbers(page, totalPages)

  return (
    <div className="flex items-center justify-center gap-1.5 py-10">

      {/* Prev */}
      <NavButton
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <ChevronLeft />
      </NavButton>

      {/* Page numbers */}
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`ellipsis-${i}`} className="w-9 text-center font-body text-sm text-secondary">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`
              w-9 h-9 rounded-full font-body text-sm font-semibold
              transition-all duration-150
              ${p === page
                ? 'bg-ink text-cream-100'
                : 'text-neutral hover:bg-cream-300 hover:text-ink'}
            `}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <NavButton
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        <ChevronRight />
      </NavButton>
    </div>
  )
}

/* ── Sub-components ── */

function NavButton({ onClick, disabled, children, ...props }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-9 h-9 flex items-center justify-center rounded-full
        border border-cream-500 font-body text-sm
        transition-all duration-150
        ${disabled
          ? 'opacity-30 cursor-not-allowed text-secondary'
          : 'text-neutral hover:border-neutral hover:text-ink cursor-pointer'}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

/* ── Helpers ── */

function buildPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  if (current <= 3)    return [1, 2, 3, '...', total]
  if (current >= total - 2) return [1, '...', total - 2, total - 1, total]

  return [1, '...', current - 1, current, current + 1, '...', total]
}

function ChevronLeft() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M15 18 9 12l6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M9 18 15 12 9 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
