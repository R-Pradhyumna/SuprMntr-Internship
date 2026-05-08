const CURRENTS_API_BASE = 'https://api.currentsapi.services/v1'
const API_KEY = process.env.CURRENTS_API_KEY

async function callCurrentsAPI(endpoint, params = {}) {
  const searchParams = new URLSearchParams()
  searchParams.set('apiKey', API_KEY)

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      searchParams.set(key, value)
    }
  }

  const url = `${CURRENTS_API_BASE}/${endpoint}?${searchParams}`
  const response = await fetch(url)
  const json = await response.json()

  if (json.status !== 'ok') {
    const err = new Error(json.message || 'Currents API request failed')
    err.statusCode = response.status === 200 ? 500 : response.status
    throw err
  }

  return json
}

function cleanArticle(article, preferredCategory = null) {
  let sourceName = 'Unknown'
  try {
    sourceName = new URL(article.url).hostname.replace('www.', '')
  } catch { /* leave as Unknown */ }

  const allCategories = Array.isArray(article.category)
    ? article.category
    : [article.category ?? '']

  const displayCategory = (preferredCategory && allCategories.includes(preferredCategory))
    ? preferredCategory
    : allCategories[0] ?? ''

  return {
    source: { id: article.id ?? null, name: sourceName },
    author: article.author ?? null,
    title: article.title,
    description: article.description ?? '',
    url: article.url,
    urlToImage: article.image || null,
    publishedAt: article.published ?? null,
    category: displayCategory,
  }
}

/**
 * Latest news — used by GET /api/news
 *
 * No category  → /latest-news  (fast, unfiltered)
 * With category → /search?category=X  (free-plan compatible;
 *   /latest-news silently ignores the category param on free accounts)
 */
export async function fetchLatestNews({ category, language = 'en', page = 1 } = {}) {
  if (category) {
    const params = {
      language,
      page_number: page,
      page_size: 20,
      category,
    }
    const json = await callCurrentsAPI('search', params)
    return {
      articles: (json.news || []).map((a) => cleanArticle(a, category)),
      totalResults: (json.news || []).length,
      page: json.page ?? page,
    }
  }

  const params = { language, page_number: page, page_size: 20 }
  const json = await callCurrentsAPI('latest-news', params)
  return {
    articles: (json.news || []).map((a) => cleanArticle(a, null)),
    totalResults: (json.news || []).length,
    page: json.page ?? page,
  }
}

export async function fetchSearch({ keywords, language = 'en', category, page = 1 } = {}) {
  const params = { keywords, language, page_number: page, page_size: 20 }
  if (category) params.category = category
  const json = await callCurrentsAPI('search', params)
  return {
    articles: (json.news || []).map((a) => cleanArticle(a, category || null)),
    totalResults: (json.news || []).length,
    page: json.page ?? page,
  }
}

export async function fetchAvailableCategories({ language = 'en' } = {}) {
  const categories = [
    { id: 'general',       name: 'General'       },
    { id: 'world',         name: 'World'         },
    { id: 'politics',      name: 'Politics'      },
    { id: 'business',      name: 'Business'      },
    { id: 'finance',       name: 'Finance'       },
    { id: 'technology',    name: 'Technology'    },
    { id: 'science',       name: 'Science'       },
    { id: 'entertainment', name: 'Entertainment' },
    { id: 'lifestyle',     name: 'Lifestyle'     },
    { id: 'sports',        name: 'Sports'        },
    { id: 'medical',       name: 'Health'        },
    { id: 'education',     name: 'Education'     },
    { id: 'environment',   name: 'Environment'   },
    { id: 'food',          name: 'Food'          },
    { id: 'travel',        name: 'Travel'        },
  ]
  return { sources: categories }
}