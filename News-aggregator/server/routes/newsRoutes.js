import { Router } from 'express'
import { getNews, searchNews, getSources } from '../controllers/newsController.js'
import { sanitizeQuery } from '../middleware/sanitizeQuery.js'

const router = Router()

// Every route runs the sanitizer first to whitelist & validate query params

// GET /api/news?category=&sources=&page=
router.get('/news', sanitizeQuery, getNews)

// GET /api/search?q=&sortBy=&language=&page=
router.get('/search', sanitizeQuery, searchNews)

// GET /api/sources?category=&language=
router.get('/sources', sanitizeQuery, getSources)

export default router
