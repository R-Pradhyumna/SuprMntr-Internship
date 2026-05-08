// Whitelist of allowed query parameter names per route
const ALLOWED_PARAMS = {
  '/news':    ['category', 'language', 'page'],
  '/search':  ['q', 'language', 'category', 'page'],
  '/sources': ['language'],
}

// Currents API categories — must match categories.js (client) and newsService.js (server)
const VALID_CATEGORIES = [
  'general', 'world', 'politics', 'business', 'finance',
  'technology', 'science', 'entertainment', 'lifestyle',
  'sports', 'medical', 'education', 'environment', 'food', 'travel',
]

/**
 * Middleware — strips unknown params and validates known ones.
 * Mutates req.query so controllers only see clean, safe values.
 */
export function sanitizeQuery(req, _res, next) {
  const routeKey = req.path          // e.g. "/news", "/search", "/sources"
  const allowed = ALLOWED_PARAMS[routeKey] || []

  // 1. Strip any param not in the whitelist
  const cleaned = {}
  for (const key of allowed) {
    if (req.query[key] !== undefined) {
      cleaned[key] = String(req.query[key]).trim()
    }
  }

  // 2. Validate specific values
  if (cleaned.category && !VALID_CATEGORIES.includes(cleaned.category)) {
    delete cleaned.category
  }

  if (cleaned.page) {
    const p = parseInt(cleaned.page, 10)
    cleaned.page = (p > 0 && p <= 180) ? p : 1   // Currents max page is 180
  }

  if (cleaned.language) {
    // Only allow 2-letter ISO codes
    cleaned.language = /^[a-z]{2}$/.test(cleaned.language)
      ? cleaned.language
      : 'en'
  }

  // 3. Cap the search query length to prevent abuse
  if (cleaned.q) {
    cleaned.q = cleaned.q.slice(0, 200)
  }

  req.query = cleaned
  next()
}
