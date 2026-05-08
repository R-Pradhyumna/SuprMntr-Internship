// Mock articles for development — swap out when Express backend is running
export const MOCK_ARTICLES = [
  {
    source: { id: 'bloomberg', name: 'Bloomberg' },
    author: 'Marcus Thorne',
    title: 'The Future of Global Infrastructure in a Decarbonized World',
    description:
      'As nations pivot toward sustainable energy, the very foundations of urban design and international trade routes are undergoing a silent, tectonic shift.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    publishedAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    category: 'world',
  },
  {
    source: { id: 'reuters', name: 'Reuters' },
    author: 'Elena Vance',
    title: 'Central Banks Signal Shift in Monetary Policy Outlook for Q4',
    description:
      'New economic indicators suggest a cooling of inflation across major European markets, leading to speculation of rate stabilization.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    category: 'business',
  },
  {
    source: { id: 'techcrunch', name: 'TechCrunch' },
    author: 'Dr. Sarah Chen',
    title: 'The Quantum Leap: New Silicon Valley Lab Claims Superposition Record',
    description:
      'A small team of researchers has achieved stable qubit states for longer than any previous commercial attempt, marking a milestone for practical quantum computing.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    category: 'tech',
  },
  {
    source: { id: 'the-verge', name: 'The Verge' },
    author: 'Julian Weber',
    title: 'How Generative Interfaces are Redefining Mobile UX in 2024',
    description:
      'The transition from static pixels to intent-based navigation is happening faster than predicted by major OS developers.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    category: 'tech',
  },
  {
    source: { id: 'bbc-news', name: 'BBC News' },
    author: 'Sophie Morel',
    title: 'Ancient Maritime Silk Road Artifacts Discovered Near Sumatra',
    description:
      'Archaeologists have unearthed a cache of preserved pottery and glass that could redefine our understanding of 9th-century trade.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1468449093551-8cf7c67b2e1a?w=800&q=80',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    category: 'science',
  },
  {
    source: { id: 'technology-review', name: 'Technology Review' },
    author: 'Leo Vance',
    title: 'The Ethics of Generative Models in High-Stakes Journalism',
    description:
      'As AI-generated content becomes indistinguishable from human writing, editorial standards must evolve to maintain public trust.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    category: 'tech',
  },
]

export const MOCK_SOURCES = [
  { id: 'bbc-news',    name: 'BBC News'    },
  { id: 'reuters',     name: 'Reuters'     },
  { id: 'techcrunch',  name: 'TechCrunch'  },
  { id: 'the-verge',   name: 'The Verge'   },
  { id: 'bloomberg',   name: 'Bloomberg'   },
]
