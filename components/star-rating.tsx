import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  value: number
  size?: number
  showValue?: boolean
  count?: number
  className?: string
}

export function StarRating({
  value,
  size = 16,
  showValue = false,
  count,
  className,
}: StarRatingProps) {
  const rounded = Math.round(value * 2) / 2
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`5점 만점에 ${value}점`}
      >
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= rounded
          const half = !filled && i + 0.5 === rounded
          return (
            <span key={i} className="relative inline-flex">
              <Star
                size={size}
                className="text-border"
                fill="currentColor"
                strokeWidth={0}
              />
              {(filled || half) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: half ? '50%' : '100%' }}
                >
                  <Star
                    size={size}
                    className="text-accent"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </span>
              )}
            </span>
          )
        })}
      </div>
      {showValue && (
        <span className="nums text-sm font-semibold text-foreground">
          {value.toFixed(1)}
        </span>
      )}
      {typeof count === 'number' && (
        <span className="nums text-xs text-muted-foreground">({count})</span>
      )}
    </div>
  )
}
