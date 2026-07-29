'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Heart, BookText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { StarRating } from '@/components/star-rating'
import type { Course } from '@/lib/mock-data'

const TYPE_STYLE: Record<string, string> = {
  전공필수: 'bg-primary/10 text-primary',
  전공선택: 'bg-info/10 text-info',
  교양필수: 'bg-accent/20 text-accent-foreground',
  교양선택: 'bg-secondary text-secondary-foreground',
}

interface CourseCardProps {
  course: Course
  /** 우측 상단에 표시할 부가 정보(예: 연관도) */
  meta?: React.ReactNode
  className?: string
}

export function CourseCard({ course, meta, className }: CourseCardProps) {
  const [fav, setFav] = useState(false)

  return (
    <div
      className={cn(
        'group relative flex flex-col rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:border-accent/50 hover:shadow-md',
        className,
      )}
    >
      <button
        onClick={() => setFav((f) => !f)}
        aria-label={fav ? '관심과목 해제' : '관심과목 추가'}
        aria-pressed={fav}
        className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary"
      >
        <Heart
          className={cn('size-4', fav && 'fill-destructive text-destructive')}
        />
      </button>

      <div className="flex items-center gap-2">
        <span
          className={cn(
            'rounded px-1.5 py-0.5 text-[11px] font-semibold',
            TYPE_STYLE[course.type],
          )}
        >
          {course.type}
        </span>
        {meta}
      </div>

      <Link href={`/course/${course.id}`} className="mt-2">
        <h3 className="pr-6 font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
          {course.name}
        </h3>
      </Link>

      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-muted-foreground">
        <span>{course.professor} 교수</span>
        <span aria-hidden>·</span>
        <span>{course.department}</span>
        <span aria-hidden>·</span>
        <span className="nums">{course.credit}학점</span>
      </p>

      <div className="mt-3 flex items-center gap-2">
        <StarRating value={course.rating} showValue count={course.reviewCount} />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {course.hashtagStats.slice(0, 3).map((h) => (
          <span
            key={h.tag}
            className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
          >
            {h.tag}
          </span>
        ))}
      </div>

      <Link
        href={`/course/${course.id}`}
        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
      >
        <BookText className="size-3.5" /> 상세 · 리뷰 보기
      </Link>
    </div>
  )
}
