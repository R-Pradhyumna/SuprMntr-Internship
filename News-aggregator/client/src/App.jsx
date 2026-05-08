import { Routes, Route } from 'react-router-dom'
import NewsPage from './pages/NewsPage'
import SearchPage from './pages/SearchPage'

export default function App() {
  return (
    <Routes>
      <Route path="/"        element={<NewsPage />} />
      <Route path="/search"  element={<SearchPage />} />
    </Routes>
  )
}
