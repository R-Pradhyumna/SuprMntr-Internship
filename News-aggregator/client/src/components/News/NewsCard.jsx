import { useState } from 'react'

// Currents API category → colour mapping from design system
const CATEGORY_COLORS = {
  general:                    'text-primary',
  society:                    'text-secondary',
  science_technology:         'text-primary',
  politics_government:        'text-tertiary',
  economy_business_finance:   'text-secondary',
  arts_culture_entertainment: 'text-secondary',
  lifestyle_leisure:          'text-neutral',
  human_interest:             'text-secondary',
  sport:                      'text-primary',
  crime_law_justice:          'text-tertiary',
  education:                  'text-primary',
  environment:                'text-tertiary',
  health:                     'text-tertiary',
}

export default function NewsCard({ article, featured = false }) {
  const [bookmarked, setBookmarked]   = useState(false)
  const [imgError,   setImgError]     = useState(false)

  if (!article) return null

  const {
    title,
    description,
    url,
    urlToImage,
    publishedAt,
    author,
    source,
    category,
  } = article

  const categoryColor = CATEGORY_COLORS[category] ?? 'text-secondary'
  const categoryLabel = (category ?? source?.name ?? '')
    .replace(/_/g, ' ')      // Currents uses underscores (e.g. "science_technology")
  const timeAgo       = formatTimeAgo(publishedAt)
  const readTime      = estimateReadTime(description)

  return (
    <article className={`
      group bg-cream-200 rounded-xl overflow-hidden
      border border-cream-400
      hover:shadow-md hover:-translate-y-0.5
      transition-all duration-200 cursor-pointer
      flex flex-col
      ${featured ? 'md:flex-row md:h-72' : ''}
    `}>
      {/* Image — with graceful fallback for CORP-blocked external images */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`block overflow-hidden shrink-0 ${featured ? 'md:w-1/2' : ''}`}
      >
        {urlToImage && !imgError ? (
          <img
            src={urlToImage}
            alt={title}
            className={`
              w-full object-cover transition-transform duration-300 group-hover:scale-105
              ${featured ? 'h-48 md:h-full' : 'h-44'}
            `}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`
            w-full bg-cream-300 flex flex-col items-center justify-center gap-1
            text-secondary select-none
            ${featured ? 'h-48 md:h-full' : 'h-44'}
          `}>
            <span className="text-3xl">🗞️</span>
            <span className="font-body text-2xs font-semibold uppercase tracking-wider">
              {source?.name ?? 'News'}
            </span>
          </div>
        )}
      </a>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Category + read time */}
        <div className="flex items-center justify-between">
          <span className={`category-label ${categoryColor}`}>
            {categoryLabel}
          </span>
          <span className="text-2xs font-body text-secondary">
            {readTime} MIN READ
          </span>
        </div>

        {/* Title */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group-hover:text-primary transition-colors duration-150"
        >
          <h2 className={`
            font-headline text-ink leading-snug
            ${featured ? 'text-xl md:text-2xl' : 'text-lg'}
            line-clamp-3
          `}>
            {title}
          </h2>
        </a>

        {/* Excerpt */}
        {description && (
          <p className="font-body text-sm text-neutral leading-relaxed line-clamp-2 flex-1">
            {description}
          </p>
        )}

        {/* Footer: source + time + bookmark */}
        <div className="flex items-center justify-between pt-1 mt-auto">
          <div className="flex items-center gap-2">
            <span className="font-body text-2xs font-bold uppercase tracking-wider text-ink">
              {source?.name}
            </span>
            {author && (
              <>
                <span className="text-cream-500">·</span>
                <span className="font-body text-2xs text-secondary truncate max-w-[100px]">
                  {author}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 text-secondary">
            <span className="font-body text-2xs">{timeAgo}</span>
            <button
              onClick={(e) => { e.preventDefault(); setBookmarked((v) => !v) }}
              aria-label="Bookmark"
              className={`transition-colors ${bookmarked ? 'text-primary' : 'hover:text-primary'}`}
            >
              <BookmarkIcon filled={bookmarked} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

/* ── Helpers ── */

function formatTimeAgo(iso) {
  if (!iso) return ''
  const diff = Date.now() - new Date(iso).getTime()
  const mins  = Math.floor(diff / 60_000)
  if (mins < 60)   return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24)  return `${hours} hours ago`
  const days  = Math.floor(hours / 24)
  return days === 1 ? 'Yesterday' : `${days} days ago`
}

function estimateReadTime(text = '') {
  return Math.max(1, Math.ceil(text.split(' ').length / 200))
}

function BookmarkIcon({ filled }) {
  return (
    <svg width="14" height="14" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
