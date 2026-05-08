export default function SourceChips({ sources, activeSource, onChange }) {
  const allSources = [{ id: '', name: 'All Sources' }, ...sources]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
      <div className="flex flex-wrap gap-2">
        {allSources.map(({ id, name }) => {
          const isActive = activeSource === id
          return (
            <button
              key={id || 'all'}
              onClick={() => onChange(id)}
              className={`
                px-3.5 py-1 rounded-full
                font-body text-xs font-semibold
                border transition-all duration-150
                ${isActive
                  ? 'bg-ink text-cream-100 border-ink'
                  : 'bg-transparent text-neutral border-cream-500 hover:border-neutral hover:text-ink'}
              `}
            >
              {name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
