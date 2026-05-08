import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import newsRoutes from './routes/newsRoutes.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
const PORT = process.env.PORT || 5000

// ── CORS ────────────────────────────────────────────────────────────────
// Allow requests from the Vite dev server (default :5173)
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  })
)

// ── JSON body parsing (not strictly needed for GET-only API, but good practice)
app.use(express.json())

// ── Routes ──────────────────────────────────────────────────────────────
app.use('/api', newsRoutes)

// ── Health-check endpoint ───────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

// ── Global error handler (must be registered last) ─────────────────────
app.use(errorHandler)

// ── Start ───────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✓ Server running → http://localhost:${PORT}`)
})
