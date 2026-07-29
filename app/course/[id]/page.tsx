import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, Sparkles, ThumbsUp, GraduationCap } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { StarRating } from '@/components/star-rating'
import { CourseReviews } from '@/components/course-reviews'
import {
  COURSES,
  getCourseById,
  getReviewsByCourse,
} from '@/lib/mock-data'

export function generateStaticParams() {
  return COURSES.map((c) => ({ id: c.id }))
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const course = getCourseById(id)
  if (!course) notFound()

  const reviews = getReviewsByCourse(id)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
        <Link
          href="/search?q="
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" /> 검색으로 돌아가기
        </Link>

        {/* 과목 헤더 */}
        <div className="mt-4 rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  {course.type}
                </span>
                {course.fieldTags.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <h1 className="mt-2 font-serif text-3xl font-bold text-primary">
                {course.name}
              </h1>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-muted-foreground">
                <span>{course.professor} 교수</span>
                <span aria-hidden>·</span>
                <span>{course.department}</span>
                <span aria-hidden>·</span>
                <span className="nums">{course.credit}학점</span>
                <span aria-hidden>·</span>
                <span className="nums">{course.grade}학년</span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 rounded-lg bg-secondary/60 px-4 py-3">
              <div className="text-center">
                <p className="nums font-serif text-3xl font-bold text-foreground">
                  {course.rating.toFixed(1)}
                </p>
                <StarRating value={course.rating} size={13} />
                <p className="nums mt-1 text-xs text-muted-foreground">
                  리뷰 {course.reviewCount}개
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI 요약 */}
        <div className="mt-4 rounded-xl border border-accent/40 bg-accent/8 p-6">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 font-semibold text-accent-foreground">
              <Sparkles className="size-4" /> AI 수강평 요약
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/12 px-3 py-1 text-xs font-semibold text-success">
              <ThumbsUp className="size-3.5" />
              <span className="nums">{course.likedPercent}%</span> 학생이 이 강의를
              좋아했어요
            </span>
          </div>
          <p className="mt-3 leading-relaxed text-foreground/90">
            {course.aiSummary}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            * 실제 수강평을 바탕으로 AI가 요약한 참고용 정보입니다.
          </p>
        </div>

        {/* 해시태그 언급 빈도 */}
        <div className="mt-4 rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-foreground">
            이런 점이 자주 언급됐어요
          </h2>
          <ul className="mt-4 space-y-3">
            {course.hashtagStats.map((h) => (
              <li key={h.tag} className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-sm font-medium text-foreground">
                  {h.tag}
                </span>
                <div
                  className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary"
                  role="img"
                  aria-label={`${h.tag} ${h.percent}%`}
                >
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${h.percent}%` }}
                  />
                </div>
                <span className="nums w-10 shrink-0 text-right text-sm font-semibold text-foreground">
                  {h.percent}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 진로 연관 분야 */}
        {course.industryTags.length > 0 && (
          <div className="mt-4 rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="flex items-center gap-1.5 font-serif text-xl font-bold text-foreground">
              <GraduationCap className="size-5 text-primary" /> 진로 연관 분야
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {course.industryTags.map((t) => (
                <Link
                  key={t.name}
                  href={`/industry?field=${encodeURIComponent(t.name)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:border-accent"
                >
                  {t.name}
                  <span className="nums rounded-full bg-accent/20 px-1.5 text-xs font-semibold text-accent-foreground">
                    연관도 {Math.round(t.score * 100)}%
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 리뷰 목록 + 작성 */}
        <div className="mt-8">
          <CourseReviews course={course} initialReviews={reviews} />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
