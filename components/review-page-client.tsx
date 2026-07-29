'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CircleCheckBig, ChevronLeft } from 'lucide-react'
import { ReviewForm } from '@/components/review-form'
import type { Course } from '@/lib/mock-data'

export function ReviewPageClient({ course }: { course: Course }) {
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-border bg-card p-10 text-center shadow-sm">
        <span className="flex size-14 items-center justify-center rounded-full bg-success/12 text-success">
          <CircleCheckBig className="size-7" />
        </span>
        <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">
          수강평이 등록되었어요
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {course.name}에 대한 소중한 후기를 남겨주셔서 감사합니다.
        </p>
        <Link
          href={`/course/${course.id}`}
          className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          과목 상세로 돌아가기
        </Link>
      </div>
    )
  }

  return (
    <>
      <Link
        href={`/course/${course.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" /> {course.name}(으)로 돌아가기
      </Link>
      <div className="mt-4 rounded-xl border border-border bg-card p-6 shadow-sm">
        <h1 className="font-serif text-2xl font-bold text-foreground">
          수강평 작성
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {course.name} · {course.professor} 교수 · {course.department}
        </p>
        <div className="mt-6">
          <ReviewForm course={course} onSubmit={() => setDone(true)} />
        </div>
      </div>
    </>
  )
}
