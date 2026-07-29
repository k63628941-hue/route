'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Compass, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SearchBar } from '@/components/search-bar'

const NAV = [
  { href: '/industry', label: '진로 분야 검색' },
  { href: '/curriculum', label: 'AI 커리큘럼' },
  { href: '/mypage', label: '마이페이지' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isHome = pathname === '/'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Compass className="size-5" />
          </span>
          <span className="font-serif text-lg font-bold text-primary">
            수강길잡이
          </span>
        </Link>

        {/* 헤더 상시 검색바 (홈에서는 히어로에 큰 검색바가 있으므로 숨김) */}
        {!isHome && (
          <div className="hidden max-w-md flex-1 md:block">
            <SearchBar size="md" />
          </div>
        )}

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-secondary text-primary'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            )
          })}
          <button className="ml-2 rounded-md border border-primary px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            로그인
          </button>
        </nav>

        <button
          className="ml-auto rounded-md p-2 text-foreground md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* 모바일: 검색바 항상 노출 */}
      <div className="border-t border-border px-4 py-2 md:hidden">
        <SearchBar size="md" />
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}
          <button className="mt-1 rounded-md border border-primary px-3 py-2 text-sm font-medium text-primary">
            로그인
          </button>
        </nav>
      )}
    </header>
  )
}
