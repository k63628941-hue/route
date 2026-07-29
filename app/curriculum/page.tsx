import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CurriculumClient } from '@/components/curriculum-client'

export const metadata: Metadata = {
  title: 'AI 맞춤 커리큘럼 설계 | 수강길잡이',
  description:
    '학과, 졸업요건, 관심 진로를 반영해 학기별 커리큘럼을 추천받으세요.',
}

export default function CurriculumPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CurriculumClient />
      </main>
      <SiteFooter />
    </div>
  )
}
