# theBrief — News Aggregator

A modern, responsive news aggregator web application built with React and Express. Fetches real-time news from the [Currents API](https://currentsapi.services/) and displays them in a clean, newspaper-inspired design.

> **Built by:** R Pradhyumna (4MH22IS075) & Rajath S (4MH22IS076)

---

## ✨ Features

- **Real-time news feed** — Latest headlines from around the world
- **Category filtering** — 15 categories (General, World, Politics, Business, Technology, Science, Sports, Health, and more)
- **Full-text search** — Search articles by keyword with category refinement
- **Responsive design** — Works on desktop, tablet, and mobile
- **Newspaper-inspired UI** — Hero article layout, clean typography, warm color palette
- **Dynamic scroll indicators** — FilterBar shows arrows when categories overflow
- **Image fallback** — Graceful placeholder when external images are blocked (CORP)
- **Pagination** — Navigate through pages of results
- **Error handling** — Friendly error states with retry capability

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, React Router v7, Vite 8 |
| **Styling** | Tailwind CSS 3 |
| **HTTP Client** | [ky](https://github.com/sindresorhus/ky) (lightweight fetch wrapper) |
| **Backend** | Express 4 (Node.js) |
| **API** | [Currents API](https://currentsapi.services/) |

---

## 📁 Project Structure

```
news_aggregator/
├── client/src/
│   ├── components/
│   │   ├── Filters/        # FilterBar (category tabs)
│   │   ├── Hero/           # Hero article banner
│   │   ├── Navbar/         # Navbar + SearchBar
│   │   └── News/           # NewsCard, NewsGrid, Pagination, SkeletonCard
│   ├── data/
│   │   ├── categories.js   # Single source of truth for all category IDs
│   │   └── mockData.js     # Mock data for offline development
│   ├── hooks/
│   │   ├── useNews.js      # News feed state management
│   │   └── useSearch.js    # Search state management
│   ├── pages/
│   │   ├── NewsPage.jsx    # Home page (feed + filters)
│   │   └── SearchPage.jsx  # Search results page
│   └── services/
│       └── api.js          # API client (ky instance)
│
├── server/
│   ├── controllers/        # Route handlers
│   ├── middleware/          # sanitizeQuery, errorHandler
│   ├── routes/             # Express route definitions
│   ├── services/           # Currents API integration
│   └── index.js            # Server entry point
│
├── index.html              # Vite entry HTML
├── vite.config.js          # Vite config (proxy to Express)
├── tailwind.config.js      # Tailwind theme customization
└── package.json            # Frontend dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A free **Currents API key** — [Register here](https://currentsapi.services/en/register)

### 1. Clone the repository

```bash
git clone https://github.com/unknownw66/news-aggregator---R-Pradhyumna_4MH22IS075-and-Rajath_S_4MH22IS076.git
cd news-aggregator---R-Pradhyumna_4MH22IS075-and-Rajath_S_4MH22IS076
```

### 2. Install dependencies

```bash
# Frontend
npm install

# Backend
cd server
npm install
cd ..
```

### 3. Configure environment variables

Create a `.env` file in the **root** directory:

```env
# Leave blank — Vite proxy handles routing to Express in dev
VITE_API_URL=

# Set to "true" to use mock data without a running backend
VITE_USE_MOCK=false
```

Create a `.env` file in the **server/** directory:

```env
# Your Currents API key
CURRENTS_API_KEY=your_api_key_here

# Server port
PORT=5000
```

### 4. Start the development servers

Open **two terminals**:

```bash
# Terminal 1 — Backend (Express on :5000)
cd server
npm run dev

# Terminal 2 — Frontend (Vite on :5173)
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔗 API Endpoints

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|-------------|
| `GET` | `/api/news` | Latest news feed | `category`, `language`, `page` |
| `GET` | `/api/search` | Search articles | `q` (required), `category`, `language`, `page` |
| `GET` | `/api/sources` | Available categories | `language` |
| `GET` | `/health` | Server health check | — |

### Available Categories

`general`, `world`, `politics`, `business`, `finance`, `technology`, `science`, `entertainment`, `lifestyle`, `sports`, `medical`, `education`, `environment`, `food`, `travel`

---

## 📦 Build for Production

```bash
npm run build
```

Output is in the `dist/` directory. Serve it with any static file server.

---

## 🔒 Security Notes

- **API keys are server-side only** — the frontend never calls the Currents API directly
- **Query sanitization middleware** validates and whitelists all incoming parameters
- **`.env` files are gitignored** — never commit API keys to the repository

---

## 📄 License

This project was built as part of an academic exercise. All rights reserved by the authors.
