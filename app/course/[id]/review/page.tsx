import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ReviewPageClient } from '@/components/review-page-client'
import { COURSES, getCourseById } from '@/lib/mock-data'

export function generateStaticParams() {
  return COURSES.map((c) => ({ id: c.id }))
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const course = getCourseById(id)
  if (!course) notFound()

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6">
        <ReviewPageClient course={course} />
      </main>
      <SiteFooter />
    </div>
  )
}
