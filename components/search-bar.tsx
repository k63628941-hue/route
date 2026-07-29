'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Clock, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { POPULAR_KEYWORDS, RECENT_KEYWORDS } from '@/lib/mock-data'

interface SearchBarProps {
  size?: 'md' | 'lg'
  defaultValue?: string
  placeholder?: string
  className?: string
  autoFocus?: boolean
}

export function SearchBar({
  size = 'md',
  defaultValue = '',
  placeholder = '과목명, 학문 분야, 진로 키워드로 검색해 보세요',
  className,
  autoFocus,
}: SearchBarProps) {
  const router = useRouter()
  const [value, setValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const go = (q: string) => {
    const query = q.trim()
    if (!query) return
    setOpen(false)
    router.push(`/search?q=${encodeURIComponent(query)}`)
  }

  const isLg = size === 'lg'

  return (
    <div className={cn('relative w-full', className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          go(value)
        }}
      >
        <div
          className={cn(
            'flex items-center gap-2 rounded-full border border-border bg-card shadow-sm transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30',
            isLg ? 'h-14 px-5' : 'h-10 px-4',
          )}
        >
          <Search
            className={cn('shrink-0 text-muted-foreground', isLg ? 'size-6' : 'size-4')}
          />
          <input
            autoFocus={autoFocus}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              blurTimer.current = setTimeout(() => setOpen(false), 150)
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
            }}
            placeholder={placeholder}
            aria-label="검색어 입력"
            className={cn(
              'w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground',
              isLg ? 'text-base' : 'text-sm',
            )}
          />
          <button
            type="submit"
            className={cn(
              'shrink-0 rounded-full bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary/90',
              isLg ? 'px-5 py-2.5 text-sm' : 'px-3 py-1.5 text-xs',
            )}
          >
            검색
          </button>
        </div>
      </form>

      {open && (
        <div
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-lg"
          onMouseDown={(e) => {
            // prevent input blur closing before click registers
            e.preventDefault()
            if (blurTimer.current) clearTimeout(blurTimer.current)
          }}
        >
          <div className="border-b border-border p-3">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Clock className="size-3.5" /> 최근 검색어
            </p>
            <div className="flex flex-wrap gap-1.5">
              {RECENT_KEYWORDS.map((k) => (
                <button
                  key={k}
                  onClick={() => go(k)}
                  className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs text-secondary-foreground transition-colors hover:border-accent/60"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <div className="p-3">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <TrendingUp className="size-3.5" /> 인기 검색어
            </p>
            <ol className="space-y-0.5">
              {POPULAR_KEYWORDS.map((k, i) => (
                <li key={k}>
                  <button
                    onClick={() => go(k)}
                    className="flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-secondary"
                  >
                    <span className="nums w-4 font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span className="text-foreground">{k}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  )
}
