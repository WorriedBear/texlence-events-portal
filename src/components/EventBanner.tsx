import type { EventCategory } from '../types/event'

const CATEGORY_ICON: Record<EventCategory, string> = {
  AI: '🤖',
  Coding: '💻',
  Design: '🎨',
  Product: '🚀',
  Workshop: '🛠️',
  'Case Competition': '📊',
}

interface EventBannerProps {
  category: EventCategory
  gradient: string
  className?: string
}

export function EventBanner({ category, gradient, className = '' }: EventBannerProps) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={`${category} event banner`}
    >
      <span className="text-4xl" aria-hidden="true">
        {CATEGORY_ICON[category]}
      </span>
    </div>
  )
}
