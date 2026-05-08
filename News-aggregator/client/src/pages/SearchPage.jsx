import { useNavigate }  from 'react-router-dom'
import { useSearch }    from '../hooks/useSearch'
import Navbar           from '../components/Navbar/Navbar'
import FilterBar        from '../components/Filters/FilterBar'
import NewsCard         from '../components/News/NewsCard'
import SkeletonCard     from '../components/News/SkeletonCard'
import Pagination       from '../components/News/Pagination'
import Footer           from '../components/Footer'

export default function SearchPage() {
  const navigate = useNavigate()
  const {
    query,
    category,
    articles,
    totalResults,
    totalPages,
    page,
    loading,
    error,
    setPage,
    setCategory,
  } = useSearch()

  return (
    <div className="min-h-screen flex flex-col bg-cream-100">

      {/* ── Navbar ── */}
      <Navbar
        activeCategory=""
        onCategoryChange={(cat) => navigate(`/?category=${cat}`)}
      />

      {/* ── Category filter bar ── */}
      <FilterBar
        activeCategory={category}
        onChange={(cat) => {
          setCategory(cat)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      />

      {/* ── Page header ── */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-6 pb-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">

          <div>
            <h1 className="font-headline text-3xl md:text-4xl text-ink">
              Search Results
            </h1>
            {!loading && query && (
              <p className="font-body text-sm text-secondary mt-1">
                {totalResults} result{totalResults !== 1 ? 's' : ''} for{' '}
                <span className="font-semibold text-ink">"{query}"</span>
                {category && (
                  <> · filtered by{' '}
                    <button
                      onClick={() => setCategory('')}
                      className="font-semibold text-primary hover:underline"
                    >
                      {category.replace(/_/g, ' ')}
                      <span className="ml-1 text-secondary">✕</span>
                    </button>
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── Results ── */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-6">

        {/* Error */}
        {error && (
          <div className="flex flex-col items-center py-20 gap-3 text-center">
            <span className="text-4xl">📡</span>
            <p className="font-headline text-xl text-ink">{error}</p>
          </div>
        )}

        {/* Empty — no query */}
        {!loading && !error && !query && (
          <div className="flex flex-col items-center py-20 gap-3 text-center">
            <span className="text-4xl">🔍</span>
            <p className="font-headline text-xl text-ink">Start searching</p>
            <p className="font-body text-sm text-secondary">
              Use the search bar above to find articles.
            </p>
          </div>
        )}

        {/* Empty — query returned nothing */}
        {!loading && !error && query && articles.length === 0 && (
          <div className="flex flex-col items-center py-20 gap-3 text-center">
            <span className="text-4xl">🗞️</span>
            <p className="font-headline text-xl text-ink">No results found</p>
            <p className="font-body text-sm text-secondary">
              Try different keywords or check your spelling.
            </p>
          </div>
        )}

        {/* Skeleton grid */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Article grid */}
        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {articles.map((article, i) => (
              <NewsCard key={article.url ?? i} article={article} />
            ))}
          </div>
        )}
      </div>

      {/* ── Pagination ── */}
      {!loading && !error && articles.length > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={(p) => {
            setPage(p)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      )}

      {/* ── Footer ── */}
      <Footer />
    </div>
  )
}
