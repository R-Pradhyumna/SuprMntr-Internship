import { useState, useEffect, useCallback, useRef } from 'react'
import { fetchNews } from '../services/api'
import { MOCK_ARTICLES } from '../data/mockData'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

/**
 * Central hook for the news feed.
 * Owns: articles, loading, error, pagination, active category filter.
 */
export function useNews() {
  const [articles,     setArticles]     = useState([])
  const [category,     setCategory]     = useState('')
  const [page,         setPage]         = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [loading,      setLoading]      = useState(true)
  const [error,        setError]        = useState(null)

  const debounceRef = useRef(null)

  const loadArticles = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        await new Promise((r) => setTimeout(r, 800))
        const filtered = MOCK_ARTICLES.filter((a) =>
          !category || a.category === category
        )
        setArticles(filtered)
        setTotalResults(filtered.length)
      } else {
        const data = await fetchNews({ category, page })
        setArticles(data.articles ?? [])
        setTotalResults(data.totalResults ?? 0)
      }
    } catch (err) {
      setError(err.message ?? 'Failed to load articles. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [category, page])

  // Debounced reload on filter / page change
  useEffect(() => {
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(loadArticles, 300)
    return () => clearTimeout(debounceRef.current)
  }, [loadArticles])

  const changeCategory = (cat) => {
    setCategory(cat)
    setPage(1)
  }

  const heroArticle  = articles[0] ?? null
  const gridArticles = articles.slice(1)

  // Currents returns page_size articles per page; if we got a full page, there's likely a next.
  const totalPages = articles.length >= 20 ? page + 1 : page

  return {
    articles,
    heroArticle,
    gridArticles,
    category,
    page,
    totalPages,
    totalResults,
    loading,
    error,
    changeCategory,
    setPage,
    retry: loadArticles,
  }
}
