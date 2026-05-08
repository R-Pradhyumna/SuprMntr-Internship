export default function SkeletonCard({ featured = false }) {
  return (
    <div className={`
      bg-cream-200 rounded-xl overflow-hidden border border-cream-400
      flex flex-col ${featured ? 'md:flex-row md:h-72' : ''}
    `}>
      {/* Image placeholder */}
      <div className={`
        skeleton shrink-0
        ${featured ? 'h-48 md:h-full md:w-1/2' : 'h-44 w-full'}
      `} />

      {/* Content placeholders */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Category */}
        <div className="skeleton h-3 w-24 rounded-full" />

        {/* Title lines */}
        <div className="space-y-2">
          <div className="skeleton h-5 w-full rounded" />
          <div className="skeleton h-5 w-4/5 rounded" />
          <div className="skeleton h-5 w-3/5 rounded" />
        </div>

        {/* Excerpt lines */}
        <div className="space-y-1.5 flex-1">
          <div className="skeleton h-3.5 w-full rounded" />
          <div className="skeleton h-3.5 w-11/12 rounded" />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="skeleton h-3 w-20 rounded-full" />
          <div className="skeleton h-3 w-16 rounded-full" />
        </div>
      </div>
    </div>
  )
}
