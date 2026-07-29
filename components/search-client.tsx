'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, SlidersHorizontal, Layers, BookMarked } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CourseCard } from '@/components/course-card'
import { COURSES, type Course, type CourseType } from '@/lib/mock-data'

type SortKey = 'rating' | 'reviews' | 'name'

const CREDITS = [2, 3]
const GRADES = [1, 2, 3, 4]
const TYPES: CourseType[] = ['전공필수', '전공선택', '교양필수', '교양선택']
const DEPARTMENTS = Array.from(new Set(COURSES.map((c) => c.department)))

function nameHit(c: Course, q: string) {
  return q !== '' && c.name.includes(q)
}
function fieldHit(c: Course, q: string) {
  return (
    q !== '' &&
    c.fieldTags.some((f) => f.includes(q) || q.includes(f)) &&
    !nameHit(c, q)
  )
}

export function SearchClient() {
  const params = useSearchParams()
  const initialQ = params.get('q') ?? ''

  const [query, setQuery] = useState(initialQ)
  const [credits, setCredits] = useState<number[]>([])
  const [grades, setGrades] = useState<number[]>([])
  const [depts, setDepts] = useState<string[]>([])
  const [types, setTypes] = useState<CourseType[]>([])
  const [sort, setSort] = useState<SortKey>('rating')

  const q = query.trim()

  const toggle = <T,>(arr: T[], v: T, set: (x: T[]) => void) => {
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])
  }

  const passesFilters = (c: Course) => {
    if (credits.length && !credits.includes(c.credit)) return false
    if (grades.length && !grades.includes(c.grade)) return false
    if (depts.length && !depts.includes(c.department)) return false
    if (types.length && !types.includes(c.type)) return false
    return true
  }

  const sortFn = (a: Course, b: Course) => {
    if (sort === 'rating') return b.rating - a.rating
    if (sort === 'reviews') return b.reviewCount - a.reviewCount
    return a.name.localeCompare(b.name, 'ko')
  }

  const { nameResults, fieldResults, total } = useMemo(() => {
    const base = COURSES.filter(passesFilters)
    if (q === '') {
      const all = [...base].sort(sortFn)
      return { nameResults: all, fieldResults: [] as Course[], total: all.length }
    }
    const nameR = base.filter((c) => nameHit(c, q)).sort(sortFn)
    const fieldR = base.filter((c) => fieldHit(c, q)).sort(sortFn)
    return {
      nameResults: nameR,
      fieldResults: fieldR,
      total: nameR.length + fieldR.length,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, credits, grades, depts, types, sort])

  const activeFilterCount =
    credits.length + grades.length + depts.length + types.length

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* 로컬 검색 입력 — 입력 즉시 클라이언트 필터링 */}
      <div className="mb-6">
        <div className="flex h-12 items-center gap-2 rounded-full border border-border bg-card px-4 shadow-sm focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="과목명, 학문 분야로 검색"
            aria-label="검색어"
            className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {q ? (
            <>
              <span className="font-semibold text-foreground">
                &lsquo;{q}&rsquo;
              </span>{' '}
              검색 결과{' '}
              <span className="nums font-semibold text-primary">{total}</span>건
            </>
          ) : (
            <>
              전체{' '}
              <span className="nums font-semibold text-primary">{total}</span>개
              과목
            </>
          )}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* 필터 */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-1.5 font-semibold text-foreground">
                <SlidersHorizontal className="size-4" /> 필터
              </p>
              {activeFilterCount > 0 && (
                <button
                  onClick={() => {
                    setCredits([])
                    setGrades([])
                    setDepts([])
                    setTypes([])
                  }}
                  className="text-xs text-accent-foreground underline"
                >
                  초기화
                </button>
              )}
            </div>

            <FilterGroup label="이수구분">
              {TYPES.map((t) => (
                <Check
                  key={t}
                  label={t}
                  checked={types.includes(t)}
                  onChange={() => toggle(types, t, setTypes)}
                />
              ))}
            </FilterGroup>

            <FilterGroup label="학점">
              {CREDITS.map((c) => (
                <Check
                  key={c}
                  label={`${c}학점`}
                  checked={credits.includes(c)}
                  onChange={() => toggle(credits, c, setCredits)}
                />
              ))}
            </FilterGroup>

            <FilterGroup label="개설 학년">
              {GRADES.map((g) => (
                <Check
                  key={g}
                  label={`${g}학년`}
                  checked={grades.includes(g)}
                  onChange={() => toggle(grades, g, setGrades)}
                />
              ))}
            </FilterGroup>

            <FilterGroup label="개설 학과" last>
              {DEPARTMENTS.map((d) => (
                <Check
                  key={d}
                  label={d}
                  checked={depts.includes(d)}
                  onChange={() => toggle(depts, d, setDepts)}
                />
              ))}
            </FilterGroup>
          </div>
        </aside>

        {/* 결과 */}
        <div>
          {/* 정렬 */}
          <div className="mb-4 flex items-center justify-end gap-2">
            <span className="text-xs text-muted-foreground">정렬</span>
            {(
              [
                { k: 'rating', label: '평점순' },
                { k: 'reviews', label: '리뷰많은순' },
                { k: 'name', label: '과목명순' },
              ] as { k: SortKey; label: string }[]
            ).map(({ k, label }) => (
              <button
                key={k}
                onClick={() => setSort(k)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  sort === k
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-accent/60',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {total === 0 && (
            <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center">
              <p className="font-serif text-lg font-bold text-foreground">
                조건에 맞는 과목이 없어요
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                검색어나 필터를 바꿔서 다시 시도해 보세요.
              </p>
            </div>
          )}

          {/* 과목명 일치 */}
          {nameResults.length > 0 && (
            <Section
              icon={<BookMarked className="size-4" />}
              title={q ? '과목명 일치' : '전체 과목'}
              count={nameResults.length}
            >
              {nameResults.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </Section>
          )}

          {/* 분야 일치 */}
          {fieldResults.length > 0 && (
            <Section
              icon={<Layers className="size-4" />}
              title={`분야: ${q}`}
              subtitle="과목명에는 없지만 이 분야에 속하는 과목이에요"
              count={fieldResults.length}
              accent
            >
              {fieldResults.map((c) => (
                <CourseCard
                  key={c.id}
                  course={c}
                  meta={
                    <span className="text-[11px] text-muted-foreground">
                      {c.fieldTags[0]} 분야
                    </span>
                  }
                />
              ))}
            </Section>
          )}
        </div>
      </div>
    </div>
  )
}

function Section({
  icon,
  title,
  subtitle,
  count,
  accent,
  children,
}: {
  icon: React.ReactNode
  title: string
  subtitle?: string
  count: number
  accent?: boolean
  children: React.ReactNode
}) {
  return (
    <section className="mb-8">
      <div
        className={cn(
          'mb-3 flex items-center gap-2 border-l-4 pl-3',
          accent ? 'border-accent' : 'border-primary',
        )}
      >
        <span
          className={cn(
            'flex size-6 items-center justify-center rounded',
            accent ? 'bg-accent/20 text-accent-foreground' : 'bg-primary/10 text-primary',
          )}
        >
          {icon}
        </span>
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground">
            {title}{' '}
            <span className="nums text-sm font-semibold text-muted-foreground">
              {count}
            </span>
          </h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  )
}

function FilterGroup({
  label,
  children,
  last,
}: {
  label: string
  children: React.ReactNode
  last?: boolean
}) {
  return (
    <div className={cn('py-3', !last && 'border-b border-border')}>
      <p className="mb-2 text-xs font-semibold text-muted-foreground">{label}</p>
      <div className="space-y-1.5">{children}</div>
    </div>
  )
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 accent-[var(--primary)]"
      />
      <span>{label}</span>
    </label>
  )
}
