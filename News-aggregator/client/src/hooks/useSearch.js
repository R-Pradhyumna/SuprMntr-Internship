import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchArticles } from '../services/api'
import { MOCK_ARTICLES } from '../data/mockData'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export function useSearch() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query    = searchParams.get('q')        ?? ''
  const page     = parseInt(searchParams.get('page') ?? '1', 10)
  const category = searchParams.get('category') ?? ''

  const [articles,     setArticles]     = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading,      setLoading]      = useState(false)
  const [error,        setError]        = useState(null)

  // Abort controller ref — cancels stale in-flight requests on re-render
  const abortRef = useRef(null)

  useEffect(() => {
    if (!query.trim()) {
      setArticles([])
      setTotalResults(0)
      return
    }

    // Cancel any previous in-flight request
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = new AbortController()

    setLoading(true)
    setError(null)

    const run = async () => {
      try {
        if (USE_MOCK) {
          await new Promise((r) => setTimeout(r, 600))
          const q = query.toLowerCase()
          const filtered = MOCK_ARTICLES.filter(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.description?.toLowerCase().includes(q)
          )
          setArticles(filtered)
          setTotalResults(filtered.length)
        } else {
          const data = await searchArticles({ q: query, category, page })
          setArticles(data.articles ?? [])
          setTotalResults(data.totalResults ?? 0)
        }
      } catch (err) {
        // Ignore errors from intentionally cancelled requests
        if (err.name === 'AbortError') return
        setError(err.message ?? 'Search failed. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    run()

    return () => {
      if (abortRef.current) abortRef.current.abort()
    }
  }, [query, category, page])

  const setPage = (p) =>
    setSearchParams({ q: query, ...(category && { category }), page: p })

  const setCategory = (cat) =>
    setSearchParams({ q: query, ...(cat && { category: cat }), page: 1 })

  // If we got a full page of 20 results, there's likely a next page
  const totalPages = articles.length >= 20 ? page + 1 : page

  return {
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
  }
}
