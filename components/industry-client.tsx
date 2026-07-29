'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Briefcase, GraduationCap, ExternalLink, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CourseCard } from '@/components/course-card'
import {
  INDUSTRY_FIELDS,
  USER_DEPARTMENT,
  coursesByIndustry,
  industryScore,
} from '@/lib/mock-data'

export function IndustryClient() {
  const params = useSearchParams()
  const initial = params.get('field')
  const initialId =
    INDUSTRY_FIELDS.find((f) => f.name === initial)?.id ?? INDUSTRY_FIELDS[0].id

  const [selected, setSelected] = useState<string>(initialId)
  const field = INDUSTRY_FIELDS.find((f) => f.id === selected)!

  const { mine, others } = useMemo(() => {
    const list = coursesByIndustry(field.name)
    return {
      mine: list.filter((c) => c.department === USER_DEPARTMENT),
      others: list.filter((c) => c.department !== USER_DEPARTMENT),
    }
  }, [field.name])

  const relMeta = (score: number) => (
    <span className="nums inline-flex items-center rounded-full bg-accent/20 px-1.5 text-[11px] font-semibold text-accent-foreground">
      연관도 {Math.round(score * 100)}%
    </span>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="max-w-2xl">
        <p className="flex items-center gap-1.5 text-sm font-medium text-accent-foreground">
          <Briefcase className="size-4" /> 진로 · 산업 분야 검색
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-primary">
          가고 싶은 산업으로 과목을 찾아보세요
        </h1>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          진출하고 싶은 분야를 고르면 연관도가 높은 순으로 과목을 정렬해
          보여드려요. 내 전공에서 바로 들을 수 있는 과목과 타 전공 과목을 구분해
          안내합니다.
        </p>
      </div>

      {/* 산업 태그 선택 */}
      <div className="mt-6 flex flex-wrap gap-2">
        {INDUSTRY_FIELDS.map((f) => (
          <button
            key={f.id}
            onClick={() => setSelected(f.id)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              selected === f.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-accent/60',
            )}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* 현재 선택 요약 */}
      <div className="mt-6 flex items-center gap-3 rounded-lg border border-accent/40 bg-accent/8 px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
          <Briefcase className="size-5" />
        </span>
        <div>
          <p className="font-serif font-bold text-primary">{field.name}</p>
          <p className="text-xs text-muted-foreground">{field.desc}</p>
        </div>
        <span className="nums ml-auto text-sm text-muted-foreground">
          관련 과목 {mine.length + others.length}개
        </span>
      </div>

      {/* 내 전공 과목 */}
      <section className="mt-8">
        <div className="mb-3 flex items-center gap-2 border-l-4 border-primary pl-3">
          <span className="flex size-6 items-center justify-center rounded bg-primary/10 text-primary">
            <GraduationCap className="size-4" />
          </span>
          <div>
            <h2 className="font-serif text-lg font-bold text-foreground">
              내 전공에서 바로 들을 수 있는 과목{' '}
              <span className="nums text-sm font-semibold text-muted-foreground">
                {mine.length}
              </span>
            </h2>
            <p className="text-xs text-muted-foreground">
              {USER_DEPARTMENT} 소속 · 별도 확인 없이 수강 가능해요
            </p>
          </div>
        </div>
        {mine.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {mine.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                meta={relMeta(industryScore(c, field.name))}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
            이 분야에 해당하는 {USER_DEPARTMENT} 과목이 아직 없어요.
          </p>
        )}
      </section>

      {/* 타 전공 과목 */}
      <section className="mt-8">
        <div className="mb-3 flex items-center gap-2 border-l-4 border-accent pl-3">
          <span className="flex size-6 items-center justify-center rounded bg-accent/20 text-accent-foreground">
            <ExternalLink className="size-4" />
          </span>
          <div>
            <h2 className="font-serif text-lg font-bold text-foreground">
              타 전공 과목{' '}
              <span className="nums text-sm font-semibold text-muted-foreground">
                {others.length}
              </span>
            </h2>
            <p className="flex items-center gap-1 text-xs text-warning">
              <Info className="size-3.5" /> 수강 가능 여부는 학과 사무실을 통해
              별도 확인이 필요해요
            </p>
          </div>
        </div>
        {others.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {others.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                meta={relMeta(industryScore(c, field.name))}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
            이 분야에 해당하는 타 전공 과목이 없어요.
          </p>
        )}
      </section>
    </div>
  )
}
