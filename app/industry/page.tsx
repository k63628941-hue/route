import { Suspense } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { IndustryClient } from '@/components/industry-client'

export default function IndustryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground">
              불러오는 중…
            </div>
          }
        >
          <IndustryClient />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
