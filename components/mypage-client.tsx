'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BookmarkX, MessageSquareText, Bookmark, PencilLine } from 'lucide-react'
import { StarRating } from '@/components/star-rating'
import {
  CURRENT_USER,
  REVIEWS,
  getCourseById,
  type Course,
} from '@/lib/mock-data'

type Tab = 'saved' | 'reviews'

export function MypageClient() {
  const [tab, setTab] = useState<Tab>('saved')
  const [saved, setSaved] = useState<Course[]>(
    CURRENT_USER.savedCourseIds
      .map((id) => getCourseById(id))
      .filter((c): c is Course => Boolean(c)),
  )

  const myReviews = REVIEWS.filter((r) =>
    CURRENT_USER.reviewIds.includes(r.id),
  ).map((r) => ({ review: r, course: getCourseById(r.courseId)! }))

  function removeSaved(id: string) {
    setSaved((prev) => prev.filter((c) => c.id !== id))
  }

  const tabs: { key: Tab; label: string; count: number; icon: typeof Bookmark }[] =
    [
      { key: 'saved', label: '찜한 과목', count: saved.length, icon: Bookmark },
      {
        key: 'reviews',
        label: '내가 쓴 수강평',
        count: myReviews.length,
        icon: MessageSquareText,
      },
    ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* 프로필 헤더 */}
      <section className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary font-serif text-2xl font-bold text-primary-foreground">
          {CURRENT_USER.name.charAt(0)}
        </span>
        <div className="flex-1">
          <h1 className="font-serif text-xl font-bold text-foreground">
            {CURRENT_USER.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {CURRENT_USER.major} · {CURRENT_USER.year}
          </p>
        </div>
        <div className="flex gap-6 text-center">
          <div>
            <p className="font-serif text-2xl font-bold text-primary">
              {saved.length}
            </p>
            <p className="text-xs text-muted-foreground">찜한 과목</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-bold text-primary">
              {myReviews.length}
            </p>
            <p className="text-xs text-muted-foreground">작성 수강평</p>
          </div>
        </div>
      </section>

      {/* 탭 */}
      <div className="mt-8 flex gap-1 border-b border-border">
        {tabs.map((t) => {
          const Icon = t.icon
          const active = tab === t.key
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="size-4" />
              {t.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs ${
                  active
                    ? 'bg-primary/10 text-primary'
                    : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {t.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* 탭 내용 */}
      <div className="mt-6">
        {tab === 'saved' &&
          (saved.length === 0 ? (
            <EmptyState
              icon={<BookmarkX className="size-8 text-muted-foreground" />}
              title="찜한 과목이 없어요"
              desc="관심 있는 과목을 찜해두면 여기에서 모아볼 수 있어요."
              href="/search"
              cta="과목 둘러보기"
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {saved.map((course) => (
                <div
                  key={course.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-border bg-card p-4 shadow-sm"
                >
                  <Link href={`/course/${course.id}`} className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <StarRating value={course.rating} size={13} />
                      <span className="text-xs text-muted-foreground">
                        ({course.reviewCount})
                      </span>
                    </div>
                    <h3 className="mt-1 truncate font-serif text-base font-bold text-foreground">
                      {course.name}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground">
                      {course.professor} · {course.department}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {course.hashtagStats.slice(0, 2).map((h) => (
                        <span
                          key={h.tag}
                          className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                        >
                          {h.tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeSaved(course.id)}
                    aria-label={`${course.name} 찜 해제`}
                    className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive"
                  >
                    <BookmarkX className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          ))}

        {tab === 'reviews' &&
          (myReviews.length === 0 ? (
            <EmptyState
              icon={
                <MessageSquareText className="size-8 text-muted-foreground" />
              }
              title="작성한 수강평이 없어요"
              desc="수강한 과목의 경험을 남겨 다른 학생을 도와주세요."
              href="/search"
              cta="수강평 쓸 과목 찾기"
            />
          ) : (
            <div className="flex flex-col gap-3">
              {myReviews.map(({ review, course }) => (
                <div
                  key={review.id}
                  className="rounded-lg border border-border bg-card p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/course/${course.id}`}
                      className="font-serif text-base font-bold text-foreground hover:text-primary"
                    >
                      {course.name}
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      {review.semester}
                    </span>
                  </div>
                  <div className="mt-1">
                    <StarRating value={review.rating} size={14} />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    {review.content}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {review.hashtags.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/course/${course.id}/review`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    <PencilLine className="size-3.5" /> 수정하기
                  </Link>
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  )
}

function EmptyState({
  icon,
  title,
  desc,
  href,
  cta,
}: {
  icon: React.ReactNode
  title: string
  desc: string
  href: string
  cta: string
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-secondary">
        {icon}
      </span>
      <h3 className="mt-4 font-serif text-lg font-bold text-foreground">
        {title}
      </h3>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{desc}</p>
      <Link
        href={href}
        className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        {cta}
      </Link>
    </div>
  )
}
