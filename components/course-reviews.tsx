'use client'

import { useEffect, useState } from 'react'
import { PenLine, MessageSquarePlus, X, CircleCheckBig } from 'lucide-react'
import { StarRating } from '@/components/star-rating'
import { ReviewForm } from '@/components/review-form'
import type { Course, Review } from '@/lib/mock-data'

interface CourseReviewsProps {
  course: Course
  initialReviews: Review[]
}

export function CourseReviews({ course, initialReviews }: CourseReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(false)

  const enough = reviews.length >= 5

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(false), 2600)
    return () => clearTimeout(t)
  }, [toast])

  // 모달 열릴 때 배경 스크롤 잠금
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleSubmit = (review: Review) => {
    setReviews((prev) => [review, ...prev])
    setOpen(false)
    setToast(true)
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-foreground">
          수강평{' '}
          <span className="nums text-base font-semibold text-muted-foreground">
            {reviews.length}
          </span>
        </h2>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
        >
          <PenLine className="size-4" /> 리뷰 작성하기
        </button>
      </div>

      {!enough && (
        <div className="mb-4 flex flex-col items-center rounded-lg border border-dashed border-accent/50 bg-accent/8 p-8 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent/20 text-accent-foreground">
            <MessageSquarePlus className="size-6" />
          </span>
          <p className="mt-3 font-serif text-lg font-bold text-foreground">
            아직 리뷰가 충분하지 않아요
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            이 과목의 첫 수강평을 남겨 후배들에게 길을 안내해 주세요.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <PenLine className="size-4" /> 첫 수강평 남기기
          </button>
        </div>
      )}

      <ul className="space-y-3">
        {reviews.map((r) => (
          <li
            key={r.id}
            className="rounded-lg border border-border bg-card p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <StarRating value={r.rating} size={14} />
              <span className="text-xs text-muted-foreground">
                {r.semester} 수강
              </span>
            </div>
            {r.hashtags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {r.hashtags.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                  >
                    {h}
                  </span>
                ))}
              </div>
            )}
            {r.content && (
              <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                {r.content}
              </p>
            )}
          </li>
        ))}
      </ul>

      {/* 리뷰 작성 모달 */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-foreground/40 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="수강평 작성"
          onClick={() => setOpen(false)}
        >
          <div
            className="my-8 w-full max-w-lg rounded-xl border border-border bg-card shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-border p-5">
              <div>
                <h3 className="font-serif text-lg font-bold text-foreground">
                  수강평 작성
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {course.name} · {course.professor} 교수
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="닫기"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-5">
              <ReviewForm
                course={course}
                onSubmit={handleSubmit}
                onCancel={() => setOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* 완료 토스트 */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-lg">
          <CircleCheckBig className="size-4 text-accent" />
          수강평이 등록되었어요. 소중한 후기 감사합니다!
        </div>
      )}
    </section>
  )
}
