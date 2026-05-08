import NewsCard    from './NewsCard'
import SkeletonCard from './SkeletonCard'

const SKELETON_COUNT = 6

export default function NewsGrid({ articles, loading, error, onRetry }) {
  /* ── Error state ── */
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center px-4">
        <span className="text-4xl">📡</span>
        <p className="font-headline text-xl text-ink">{error}</p>
        <button
          onClick={onRetry}
          className="
            mt-2 px-5 py-2 rounded-full
            bg-primary text-cream-50 font-body text-sm font-semibold
            hover:bg-opacity-90 transition-colors
          "
        >
          Try again
        </button>
      </div>
    )
  }

  /* ── Empty state (not loading, no articles) ── */
  if (!loading && articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-center px-4">
        <span className="text-4xl">🗞️</span>
        <p className="font-headline text-xl text-ink">No stories found</p>
        <p className="font-body text-sm text-secondary">
          Try a different category or source filter.
        </p>
      </div>
    )
  }

  /* ── Skeleton loading ── */
  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <p className="font-body text-xs font-bold uppercase tracking-widest text-secondary mb-4">
          Latest Stories
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>
    )
  }

  /* ── Articles grid ── */
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <p className="font-body text-xs font-bold uppercase tracking-widest text-secondary mb-4">
        Latest Stories
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.map((article, i) => (
          <NewsCard key={`${article.url || ''}-${i}`} article={article} />
        ))}
      </div>
    </section>
  )
}
