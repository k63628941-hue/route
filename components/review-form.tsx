'use client'

import { useMemo, useState } from 'react'
import { Star, Sparkles, Plus, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HashtagChip } from '@/components/hashtag-chip'
import {
  PRESET_HASHTAGS,
  suggestHashtags,
  type Course,
  type Review,
} from '@/lib/mock-data'

interface ReviewFormProps {
  course: Course
  onSubmit: (review: Review) => void
  onCancel?: () => void
}

export function ReviewForm({ course, onSubmit, onCancel }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [content, setContent] = useState('')

  const toggleTag = (tag: string) =>
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )

  // 자유 텍스트가 일정 길이 이상이면 AI 추천 해시태그 흉내 (단순 keyword 매칭)
  const suggestions = useMemo(() => {
    if (content.trim().length < 10) return []
    return suggestHashtags(content).filter((t) => !selected.includes(t))
  }, [content, selected])

  const canSubmit = rating > 0

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    onSubmit({
      id: `r-${Date.now()}`,
      courseId: course.id,
      rating,
      hashtags: selected,
      content: content.trim(),
      semester: '2026-1',
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 별점 */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground">
          별점 <span className="text-destructive">*</span>
        </label>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => {
            const n = i + 1
            const active = (hover || rating) >= n
            return (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                aria-label={`${n}점`}
                className="p-0.5"
              >
                <Star
                  className={cn(
                    'size-7 transition-colors',
                    active ? 'text-accent' : 'text-border',
                  )}
                  fill="currentColor"
                  strokeWidth={0}
                />
              </button>
            )
          })}
          {rating > 0 && (
            <span className="nums ml-2 text-sm font-semibold text-foreground">
              {rating}.0
            </span>
          )}
        </div>
      </div>

      {/* 사전 정의 해시태그 */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground">
          해시태그{' '}
          <span className="font-normal text-muted-foreground">
            (여러 개 선택 가능)
          </span>
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESET_HASHTAGS.map((tag) => (
            <HashtagChip
              key={tag}
              tag={tag}
              as="button"
              selected={selected.includes(tag)}
              onClick={() => toggleTag(tag)}
            />
          ))}
        </div>
      </div>

      {/* 자유 텍스트 */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground">
          수강평
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          placeholder="강의 방식, 과제량, 시험 난이도 등 후배들에게 도움이 될 경험을 적어주세요."
          className="w-full resize-none rounded-lg border border-border bg-card p-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30"
        />

        {/* AI 추천 해시태그 */}
        <div className="mt-3 rounded-lg border border-dashed border-accent/50 bg-accent/8 p-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-accent-foreground">
            <Sparkles className="size-3.5" /> AI 추천 해시태그
          </p>
          {suggestions.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {suggestions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className="inline-flex items-center gap-1 rounded-full border border-accent/60 bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Plus className="size-3" /> {tag}
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              {content.trim().length < 10
                ? '내용을 10자 이상 입력하면 어울리는 태그를 추천해 드려요.'
                : '추천할 태그를 찾지 못했어요. 직접 골라보세요.'}
            </p>
          )}
        </div>
      </div>

      {/* 버튼 */}
      <div className="flex items-center justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
          >
            취소
          </button>
        )}
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Check className="size-4" /> 수강평 등록
        </button>
      </div>
    </form>
  )
}
