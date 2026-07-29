import Link from 'next/link'
import {
  Atom,
  Cpu,
  BookOpen,
  Users,
  Palette,
  Shapes,
  ArrowRight,
  Sparkles,
  Compass,
} from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SearchBar } from '@/components/search-bar'
import { StarRating } from '@/components/star-rating'
import {
  FIELD_CATEGORIES,
  POPULAR_KEYWORDS,
  REVIEWS,
  getCourseById,
} from '@/lib/mock-data'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  atom: Atom,
  cpu: Cpu,
  'book-open': BookOpen,
  users: Users,
  palette: Palette,
  shapes: Shapes,
}

export default function HomePage() {
  const recentReviews = REVIEWS.slice(0, 4).map((r) => ({
    review: r,
    course: getCourseById(r.courseId)!,
  }))

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          {/* trail-map 모티프: 은은한 점선 그리드 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'radial-gradient(var(--border) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-24">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-foreground">
              <Sparkles className="size-3.5" /> AI 기반 수강 도우미
            </span>
            <h1 className="mt-5 text-balance font-serif text-4xl font-bold leading-tight text-primary sm:text-5xl">
              과목명을 몰라도,
              <br />
              관심 분야로 찾아보세요
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              수강평을 해시태그와 AI 요약으로 빠르게 파악하고, 진로 키워드로 관련
              과목을 찾고, 학기별 커리큘럼까지 안내받으세요.
            </p>

            <div className="mx-auto mt-8 max-w-2xl">
              <SearchBar size="lg" />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-muted-foreground">인기 검색어</span>
              {POPULAR_KEYWORDS.map((k) => (
                <Link
                  key={k}
                  href={`/search?q=${encodeURIComponent(k)}`}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-primary"
                >
                  {k}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* 학문 분야 카테고리 */}
          <section className="py-14">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  학문 분야로 둘러보기
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  관심 있는 분야를 골라 관련 과목을 한눈에 살펴보세요.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {FIELD_CATEGORIES.map((cat) => {
                const Icon = ICONS[cat.icon] ?? Shapes
                return (
                  <Link
                    key={cat.id}
                    href={`/search?q=${encodeURIComponent(cat.name)}`}
                    className="group flex flex-col items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
                  >
                    <span className="flex size-10 items-center justify-center rounded-md bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{cat.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {cat.desc}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>

          {/* 두 개의 대표 기능 안내 */}
          <section className="grid gap-4 pb-4 md:grid-cols-2">
            <Link
              href="/industry"
              className="group relative overflow-hidden rounded-xl border border-border bg-primary p-6 text-primary-foreground shadow-sm"
            >
              <Compass className="absolute -bottom-4 -right-4 size-28 text-primary-foreground/10" />
              <p className="text-xs font-medium text-accent">진로 · 산업 검색</p>
              <h3 className="mt-2 font-serif text-xl font-bold">
                &quot;반도체&quot; 같은 키워드로
                <br />
                관련 과목 찾기
              </h3>
              <p className="mt-2 max-w-xs text-sm text-primary-foreground/70">
                진출하고 싶은 산업을 고르면 연관도가 높은 과목을 정렬해 보여줘요.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                분야 검색하기{' '}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/curriculum"
              className="group relative overflow-hidden rounded-xl border border-accent/40 bg-accent/10 p-6 shadow-sm"
            >
              <Sparkles className="absolute -bottom-4 -right-4 size-28 text-accent/20" />
              <p className="text-xs font-medium text-accent-foreground">
                AI 맞춤 설계
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-primary">
                졸업요건 · 관심 진로 반영
                <br />
                학기별 커리큘럼 추천
              </h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                학과와 관심 분야를 입력하면 학기별 로드맵으로 안내해 드려요.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                커리큘럼 설계하기{' '}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </section>

          {/* 최근 등록된 리뷰 */}
          <section className="py-14">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  최근 등록된 수강평
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  방금 올라온 따끈한 수강평을 확인해 보세요.
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {recentReviews.map(({ review, course }) => (
                <Link
                  key={review.id}
                  href={`/course/${course.id}`}
                  className="flex flex-col rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {review.semester}
                    </span>
                    <StarRating value={review.rating} size={13} />
                  </div>
                  <h3 className="mt-2 font-serif text-base font-bold text-foreground">
                    {course.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {course.department}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/80">
                    {review.content}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {review.hashtags.slice(0, 2).map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
