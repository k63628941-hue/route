'use client'

import { useMemo, useState } from 'react'
import {
  Sparkles,
  Plus,
  X,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Info,
  RotateCcw,
  MapPin,
  Flag,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  INDUSTRY_FIELDS,
  CURRICULUM_RESULT,
  COURSES,
  type CurriculumSemester,
  type CurriculumCourse,
} from '@/lib/mock-data'

const DEPARTMENTS = [
  '컴퓨터공학과',
  '전자공학과',
  '수학과',
  '통계학과',
  '경제학과',
  '심리학과',
]

const CATEGORY_STYLE: Record<string, string> = {
  전공필수: 'bg-primary/10 text-primary',
  전공선택: 'bg-info/10 text-info',
  교양필수: 'bg-accent/20 text-accent-foreground',
  교양선택: 'bg-secondary text-secondary-foreground',
  관심분야: 'bg-accent/20 text-accent-foreground',
}

const REASONS = [
  '관심 분야 연관도가 높은 과목입니다.',
  '전공선택 학점으로 인정되어 균형에 도움이 됩니다.',
  '선수과목 이수 흐름에 맞춰 배치했습니다.',
  '평점이 높아 만족도가 기대되는 과목입니다.',
]

export function CurriculumClient() {
  const [stage, setStage] = useState<'input' | 'result'>('input')

  // 입력 폼 상태
  const [majors, setMajors] = useState<string[]>(['컴퓨터공학과'])
  const [grade, setGrade] = useState('3')
  const [term, setTerm] = useState('1')
  const [earnedCredits, setEarnedCredits] = useState('72')
  const [remainingSemesters, setRemainingSemesters] = useState('3')
  const [interests, setInterests] = useState<string[]>([
    'AI·데이터사이언스',
    '반도체',
  ])

  // 결과 상태 (추가/제외 가능하도록 깊은 복사)
  const [result, setResult] = useState<CurriculumSemester[]>([])

  const addMajor = () => {
    const next = DEPARTMENTS.find((d) => !majors.includes(d))
    if (next) setMajors([...majors, next])
  }
  const setMajorAt = (i: number, v: string) =>
    setMajors(majors.map((m, idx) => (idx === i ? v : m)))
  const removeMajor = (i: number) =>
    setMajors(majors.filter((_, idx) => idx !== i))

  const toggleInterest = (name: string) =>
    setInterests((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    )
  const moveInterest = (i: number, dir: -1 | 1) => {
    const j = i + dir
    if (j < 0 || j >= interests.length) return
    const next = [...interests]
    ;[next[i], next[j]] = [next[j], next[i]]
    setInterests(next)
  }

  const generate = () => {
    setResult(JSON.parse(JSON.stringify(CURRICULUM_RESULT)))
    setStage('result')
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const removeCourse = (semIdx: number, courseId: string) => {
    setResult((prev) =>
      prev.map((s, i) =>
        i === semIdx
          ? { ...s, courses: s.courses.filter((c) => c.courseId !== courseId) }
          : s,
      ),
    )
  }

  const addCourse = (semIdx: number, courseId: string) => {
    const course = COURSES.find((c) => c.id === courseId)
    if (!course) return
    const newCourse: CurriculumCourse = {
      courseId: course.id,
      name: course.name,
      credit: course.credit,
      category: course.type,
      reason: REASONS[Math.floor(Math.random() * REASONS.length)],
    }
    setResult((prev) =>
      prev.map((s, i) =>
        i === semIdx ? { ...s, courses: [...s.courses, newCourse] } : s,
      ),
    )
  }

  if (stage === 'input') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="max-w-2xl">
          <p className="flex items-center gap-1.5 text-sm font-medium text-accent-foreground">
            <Sparkles className="size-4" /> AI 맞춤 커리큘럼 설계
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary">
            나에게 맞는 학기별 로드맵을 그려보세요
          </h1>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            학과 졸업요건과 관심 진로를 반영해 남은 학기의 커리큘럼을 제안해
            드려요. 아래 정보를 입력해 주세요.
          </p>
        </div>

        <div className="mt-8 space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm">
          {/* 학과 */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              학과 (복수전공·부전공 추가 가능)
            </label>
            <div className="space-y-2">
              {majors.map((m, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-14 shrink-0 text-xs text-muted-foreground">
                    {i === 0 ? '주전공' : `추가 ${i}`}
                  </span>
                  <select
                    value={m}
                    onChange={(e) => setMajorAt(i, e.target.value)}
                    className="h-10 flex-1 rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {i > 0 && (
                    <button
                      onClick={() => removeMajor(i)}
                      aria-label="전공 삭제"
                      className="rounded-md p-2 text-muted-foreground hover:bg-secondary"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {majors.length < 3 && (
              <button
                onClick={addMajor}
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                <Plus className="size-4" /> 복수전공·부전공 추가
              </button>
            )}
          </div>

          {/* 학년/학기, 기이수 학점, 남은 학기 */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="현재 학년">
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
              >
                {['1', '2', '3', '4'].map((g) => (
                  <option key={g} value={g}>
                    {g}학년
                  </option>
                ))}
              </select>
            </Field>
            <Field label="현재 학기">
              <select
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
              >
                {['1', '2'].map((t) => (
                  <option key={t} value={t}>
                    {t}학기
                  </option>
                ))}
              </select>
            </Field>
            <Field label="기이수 학점">
              <input
                type="number"
                value={earnedCredits}
                onChange={(e) => setEarnedCredits(e.target.value)}
                className="nums h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </Field>
            <Field label="남은 학기 수">
              <input
                type="number"
                value={remainingSemesters}
                onChange={(e) => setRemainingSemesters(e.target.value)}
                className="nums h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </Field>
          </div>

          {/* 관심 분야 */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              관심 분야 (여러 개 선택 가능)
            </label>
            <div className="flex flex-wrap gap-2">
              {INDUSTRY_FIELDS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => toggleInterest(f.name)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                    interests.includes(f.name)
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:border-accent/60',
                  )}
                >
                  {f.name}
                </button>
              ))}
            </div>

            {interests.length > 0 && (
              <div className="mt-3 rounded-lg border border-border bg-secondary/40 p-3">
                <p className="mb-2 text-xs font-semibold text-muted-foreground">
                  우선순위 (위로 올릴수록 먼저 반영돼요)
                </p>
                <ul className="space-y-1.5">
                  {interests.map((name, i) => (
                    <li
                      key={name}
                      draggable
                      onDragStart={(e) =>
                        e.dataTransfer.setData('text/plain', String(i))
                      }
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault()
                        const from = Number(e.dataTransfer.getData('text/plain'))
                        if (Number.isNaN(from) || from === i) return
                        const next = [...interests]
                        const [moved] = next.splice(from, 1)
                        next.splice(i, 0, moved)
                        setInterests(next)
                      }}
                      className="flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5"
                    >
                      <GripVertical className="size-4 shrink-0 cursor-grab text-muted-foreground" />
                      <span className="nums w-5 text-sm font-bold text-accent-foreground">
                        {i + 1}
                      </span>
                      <span className="flex-1 text-sm text-foreground">
                        {name}
                      </span>
                      <button
                        onClick={() => moveInterest(i, -1)}
                        disabled={i === 0}
                        aria-label="우선순위 올리기"
                        className="rounded p-1 text-muted-foreground hover:bg-secondary disabled:opacity-30"
                      >
                        <ArrowUp className="size-4" />
                      </button>
                      <button
                        onClick={() => moveInterest(i, 1)}
                        disabled={i === interests.length - 1}
                        aria-label="우선순위 내리기"
                        className="rounded p-1 text-muted-foreground hover:bg-secondary disabled:opacity-30"
                      >
                        <ArrowDown className="size-4" />
                      </button>
                      <button
                        onClick={() => toggleInterest(name)}
                        aria-label="관심 분야 제거"
                        className="rounded p-1 text-muted-foreground hover:bg-secondary"
                      >
                        <X className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            onClick={generate}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 sm:w-auto"
          >
            <Sparkles className="size-4" /> 커리큘럼 생성하기
          </button>
        </div>
      </div>
    )
  }

  // ----- 결과 단계 -----
  return (
    <CurriculumResult
      result={result}
      majors={majors}
      interests={interests}
      onRemove={removeCourse}
      onAdd={addCourse}
      onReset={() => setStage('input')}
    />
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}

function CurriculumResult({
  result,
  majors,
  interests,
  onRemove,
  onAdd,
  onReset,
}: {
  result: CurriculumSemester[]
  majors: string[]
  interests: string[]
  onRemove: (semIdx: number, courseId: string) => void
  onAdd: (semIdx: number, courseId: string) => void
  onReset: () => void
}) {
  const totalCredits = result.reduce(
    (sum, s) => sum + s.courses.reduce((a, c) => a + c.credit, 0),
    0,
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium text-accent-foreground">
            <Sparkles className="size-4" /> AI 추천 커리큘럼
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary">
            {majors[0]} 맞춤 로드맵
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            관심 분야:{' '}
            <span className="font-medium text-foreground">
              {interests.join(', ') || '미선택'}
            </span>{' '}
            · 총{' '}
            <span className="nums font-semibold text-primary">
              {totalCredits}
            </span>
            학점 · {result.length}개 학기
          </p>
        </div>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-foreground hover:bg-secondary"
        >
          <RotateCcw className="size-4" /> 다시 설계하기
        </button>
      </div>

      {/* 안내 문구 (상단) */}
      <div className="mt-4 flex items-start gap-2 rounded-lg border border-info/30 bg-info/8 px-4 py-3 text-sm text-info">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>
          본 추천은 참고용이며, 최종 수강 계획은 반드시 학과 사무실을 통해 확인해
          주세요.
        </p>
      </div>

      {/* 트레일맵: 점선 경로가 학기 카드를 잇는 형태 */}
      <div className="relative mt-8 pl-8">
        {/* 세로 점선 경로 */}
        <div
          aria-hidden
          className="absolute bottom-4 left-[11px] top-4 border-l-2 border-dashed border-trail"
        />

        <div className="space-y-8">
          {result.map((sem, semIdx) => {
            const semCredits = sem.courses.reduce((a, c) => a + c.credit, 0)
            return (
              <div key={sem.semester} className="relative">
                {/* 트레일 마커 */}
                <span className="absolute -left-8 top-1 flex size-6 items-center justify-center rounded-full border-2 border-trail bg-background">
                  <span className="size-2.5 rounded-full bg-trail" />
                </span>

                <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-foreground">
                        {sem.label}
                      </h2>
                      <p className="nums text-xs text-muted-foreground">
                        {sem.semester} · {sem.courses.length}과목 · {semCredits}
                        학점
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {sem.courses.map((c) => (
                      <li
                        key={c.courseId}
                        className="group flex items-start gap-3 rounded-lg border border-border bg-background/60 p-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                'rounded px-1.5 py-0.5 text-[11px] font-semibold',
                                CATEGORY_STYLE[c.category],
                              )}
                            >
                              {c.category}
                            </span>
                            <span className="font-semibold text-foreground">
                              {c.name}
                            </span>
                            <span className="nums text-xs text-muted-foreground">
                              {c.credit}학점
                            </span>
                          </div>
                          <p className="mt-1 flex items-start gap-1 text-xs leading-relaxed text-muted-foreground">
                            <MapPin className="mt-0.5 size-3 shrink-0 text-accent-foreground" />
                            {c.reason}
                          </p>
                        </div>
                        <button
                          onClick={() => onRemove(semIdx, c.courseId)}
                          aria-label={`${c.name} 제외`}
                          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        >
                          <X className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <AddCourseMenu
                    existingIds={sem.courses.map((c) => c.courseId)}
                    onAdd={(id) => onAdd(semIdx, id)}
                  />
                </div>
              </div>
            )
          })}

          {/* 도착 마커 */}
          <div className="relative">
            <span className="absolute -left-8 top-0 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Flag className="size-3.5" />
            </span>
            <p className="pt-0.5 font-serif font-bold text-primary">졸업 🎓 </p>
          </div>
        </div>
      </div>

      {/* 안내 문구 (하단) */}
      <p className="mt-8 text-center text-xs text-muted-foreground">
        본 추천은 참고용이며 최종 확인은 학과 사무실을 통해야 합니다.
      </p>
    </div>
  )
}

function AddCourseMenu({
  existingIds,
  onAdd,
}: {
  existingIds: string[]
  onAdd: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const candidates = useMemo(
    () => COURSES.filter((c) => !existingIds.includes(c.id)).slice(0, 6),
    [existingIds],
  )

  return (
    <div className="relative mt-3">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-1 rounded-lg border border-dashed border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-primary"
      >
        <Plus className="size-4" /> 과목 추가
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-1 w-72 overflow-hidden rounded-lg border border-border bg-popover shadow-lg">
          <p className="border-b border-border px-3 py-2 text-xs font-semibold text-muted-foreground">
            추가할 과목 선택
          </p>
          {candidates.length > 0 ? (
            <ul className="max-h-60 overflow-y-auto">
              {candidates.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      onAdd(c.id)
                      setOpen(false)
                    }}
                    className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-secondary"
                  >
                    <span className="truncate text-foreground">{c.name}</span>
                    <span className="nums shrink-0 text-xs text-muted-foreground">
                      {c.type} · {c.credit}학점
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-4 text-center text-xs text-muted-foreground">
              추가할 수 있는 과목이 없어요.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
