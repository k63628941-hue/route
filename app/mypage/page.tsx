import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MypageClient } from '@/components/mypage-client'

export const metadata: Metadata = {
  title: '마이페이지 | 수강길잡이',
  description: '찜한 과목과 내가 작성한 수강평을 모아보세요.',
}

export default function MyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <MypageClient />
      </main>
      <SiteFooter />
    </div>
  )
}
