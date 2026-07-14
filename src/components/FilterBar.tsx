import type { EventCategory } from '../types/event'

interface FilterBarProps {
  categories: EventCategory[]
  active: EventCategory | 'All'
  onChange: (category: EventCategory | 'All') => void
}

export function FilterBar({ categories, active, onChange }: FilterBarProps) {
  const allOptions: (EventCategory | 'All')[] = ['All', ...categories]

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by category">
      {allOptions.map((category) => {
        const isActive = active === category
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              isActive
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-300 bg-white text-slate-600 hover:border-brand-400 hover:text-brand-700'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
