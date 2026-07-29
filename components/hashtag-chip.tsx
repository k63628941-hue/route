import { cn } from '@/lib/utils'

interface HashtagChipProps {
  tag: string
  /** 0~100 언급 빈도 — 높을수록 배경색이 진해집니다 */
  intensity?: number
  percent?: number
  selected?: boolean
  onClick?: () => void
  as?: 'span' | 'button'
  className?: string
}

export function HashtagChip({
  tag,
  intensity,
  percent,
  selected,
  onClick,
  as,
  className,
}: HashtagChipProps) {
  const Comp = (as ?? (onClick ? 'button' : 'span')) as 'span'

  // intensity(0~100)에 따라 골드 배경의 진하기를 단계화
  let intensityClass = 'bg-secondary text-secondary-foreground border-border'
  if (typeof intensity === 'number') {
    if (intensity >= 70)
      intensityClass = 'bg-accent/85 text-accent-foreground border-accent'
    else if (intensity >= 50)
      intensityClass = 'bg-accent/45 text-accent-foreground border-accent/50'
    else if (intensity >= 30)
      intensityClass = 'bg-accent/25 text-foreground border-accent/30'
    else intensityClass = 'bg-accent/12 text-foreground border-accent/20'
  }

  const selectedClass = selected
    ? 'bg-primary text-primary-foreground border-primary'
    : ''

  return (
    <Comp
      onClick={onClick}
      aria-pressed={as === 'button' || onClick ? selected : undefined}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
        onClick && 'cursor-pointer hover:border-accent/60',
        selected ? selectedClass : intensityClass,
        className,
      )}
    >
      <span>{tag}</span>
      {typeof percent === 'number' && (
        <span className="nums font-semibold opacity-80">{percent}%</span>
      )}
    </Comp>
  )
}
