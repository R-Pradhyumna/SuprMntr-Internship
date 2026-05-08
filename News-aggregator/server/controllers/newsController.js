import {
  fetchLatestNews,
  fetchSearch,
  fetchAvailableCategories,
} from '../services/newsService.js'

/**
 * GET /api/news
 * Fetch latest news, optionally filtered by category.
 */
export async function getNews(req, res, next) {
  try {
    const { category, language, page } = req.query
    const data = await fetchLatestNews({ category, language, page })
    res.json(data)
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/search
 * Full-text keyword search across articles.
 */
export async function searchNews(req, res, next) {
  try {
    const { q, language, category, page } = req.query

    if (!q) {
      return res.status(400).json({ error: 'Search query "q" is required.' })
    }

    const data = await fetchSearch({ keywords: q, language, category, page })
    res.json(data)
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/sources
 * List available news categories (used as "sources" by the frontend).
 */
export async function getSources(req, res, next) {
  try {
    const { language } = req.query
    const data = await fetchAvailableCategories({ language })
    res.json(data)
  } catch (err) {
    next(err)
  }
}
