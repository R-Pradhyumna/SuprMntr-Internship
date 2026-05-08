import Navbar      from '../components/Navbar/Navbar'
import FilterBar   from '../components/Filters/FilterBar'
import HeroArticle from '../components/Hero/HeroArticle'
import NewsGrid    from '../components/News/NewsGrid'
import Pagination  from '../components/News/Pagination'
import Footer      from '../components/Footer'
import { useNews } from '../hooks/useNews'

export default function NewsPage() {
  const {
    heroArticle,
    gridArticles,
    category,
    page,
    totalPages,
    loading,
    error,
    changeCategory,
    setPage,
    retry,
  } = useNews()

  return (
    <div className="min-h-screen flex flex-col bg-cream-100">

      {/* ── Navigation ── */}
      <Navbar
        activeCategory={category}
        onCategoryChange={changeCategory}
      />

      {/* ── Category filter tabs ── */}
      <FilterBar
        activeCategory={category}
        onChange={changeCategory}
      />

      {/* ── Hero / top story ── */}
      <HeroArticle article={heroArticle} loading={loading} />

      {/* ── Article grid ── */}
      <div className="flex-1">
        <NewsGrid
          articles={gridArticles}
          loading={loading}
          error={error}
          onRetry={retry}
        />
      </div>

      {/* ── Pagination ── */}
      {!loading && !error && (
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
