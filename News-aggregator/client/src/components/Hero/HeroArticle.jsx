import { useState } from 'react'
import SkeletonCard from '../News/SkeletonCard'

export default function HeroArticle({ article, loading }) {
  const [bookmarked, setBookmarked] = useState(false)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <SkeletonCard featured />
      </div>
    )
  }

  if (!article) return null

  const {
    title,
    description,
    url,
    urlToImage,
    publishedAt,
    source,
    category,
  } = article

  const timeAgo     = formatTimeAgo(publishedAt)
  const sourceName  = source?.name ?? ''
  const categoryLabel = (category ?? sourceName).replace(/-/g, ' ').toUpperCase()

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <article className="
        group relative overflow-hidden rounded-2xl bg-cream-200
        border border-cream-400
        flex flex-col md:flex-row md:h-[420px]
        hover:shadow-lg transition-shadow duration-300
      ">

        {/* ── Image panel ── */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block md:w-[55%] shrink-0 overflow-hidden"
        >
          {urlToImage ? (
            <img
              src={urlToImage}
              alt={title}
              className="w-full h-64 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => { e.target.style.display = 'none' }}
            />
          ) : (
            <div className="w-full h-64 md:h-full bg-cream-300" />
          )}

          {/* Source badge over image */}
          <div className="absolute top-4 left-4">
            <span className="
              font-body text-2xs font-bold uppercase tracking-widest
              bg-ink text-cream-100 px-3 py-1 rounded-full
            ">
              {sourceName}
            </span>
          </div>
        </a>

        {/* ── Content panel ── */}
        <div className="flex flex-col justify-center p-6 md:p-10 gap-4 flex-1">

          {/* Category + time */}
          <div className="flex items-center gap-3">
            <span className="category-label text-primary">{categoryLabel}</span>
            <span className="text-cream-500">·</span>
            <span className="font-body text-2xs text-secondary">{timeAgo}</span>
          </div>

          {/* Headline */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group-hover:text-primary transition-colors duration-200"
          >
            <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl text-ink leading-tight">
              {title}
            </h1>
          </a>

          {/* Description */}
          {description && (
            <p className="font-body text-sm md:text-base text-neutral leading-relaxed line-clamp-3">
              {description}
            </p>
          )}

          {/* CTA row */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                bg-ink text-cream-100
                font-body text-sm font-semibold
                px-5 py-2.5 rounded-full
                hover:bg-primary transition-colors duration-200
              "
            >
              Read article
              <ArrowRight />
            </a>

            <button
              onClick={() => setBookmarked((v) => !v)}
              aria-label="Bookmark article"
              className={`
                p-2.5 rounded-full border transition-all duration-200
                ${bookmarked
                  ? 'bg-primary text-cream-100 border-primary'
                  : 'border-cream-500 text-neutral hover:border-primary hover:text-primary'}
              `}
            >
              <BookmarkIcon filled={bookmarked} />
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}

/* ── Helpers ── */

function formatTimeAgo(iso) {
  if (!iso) return ''
  const diff  = Date.now() - new Date(iso).getTime()
  const mins  = Math.floor(diff / 60_000)
  if (mins < 60)  return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} hours ago`
  const days  = Math.floor(hours / 24)
  return days === 1 ? 'Yesterday' : `${days} days ago`
}

function ArrowRight() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BookmarkIcon({ filled }) {
  return (
    <svg width="14" height="14" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
