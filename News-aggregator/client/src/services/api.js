import ky from 'ky'

// Base Ky instance — all requests go through Express (never the news API directly)
const api = ky.create({
  prefix: import.meta.env.VITE_API_URL ?? '',
  timeout: 10_000,
  // Retry once on network errors or 503 (backend restarting).
  // 500ms delay gives the server time to come back up.
  retry: {
    limit: 2,
    statusCodes: [503],
    backoffLimit: 500,
  },
  hooks: {
    beforeError: [
      (error) => {
        const { response } = error
        if (response?.status === 429) {
          error.message = 'Rate limit reached. Please wait a moment.'
        }
        if (response?.status === 503) {
          error.message = 'Server is starting up — please refresh in a moment.'
        }
        return error
      },
    ],
  },
})

/**
 * Fetch latest news / category news
 * GET /api/news?category=&language=&page=
 */
export async function fetchNews({ category = '', language = 'en', page = 1 } = {}) {
  const searchParams = { language }
  if (category) searchParams.category = category
  if (page > 1) searchParams.page     = page

  return api.get('api/news', { searchParams }).json()
}

/**
 * Full-text article search
 * GET /api/search?q=&language=&category=&page=
 */
export async function searchArticles({ q, language = 'en', category = '', page = 1 } = {}) {
  const searchParams = { q, language, page }
  if (category) searchParams.category = category
  return api.get('api/search', { searchParams }).json()
}

/**
 * Fetch available categories (rendered as source chips)
 * GET /api/sources?language=
 */
export async function fetchSources({ category = '', language = 'en' } = {}) {
  const searchParams = { language }
  if (category) searchParams.category = category
  return api.get('api/sources', { searchParams }).json()
}
