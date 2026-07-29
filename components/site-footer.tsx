import Link from 'next/link'
import { Compass } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Compass className="size-4" />
              </span>
              <span className="font-serif text-base font-bold text-primary">
                수강길잡이
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              과목명을 몰라도 관심 분야로 찾고, 수강평과 AI 요약으로 빠르게
              파악하며, 학기별 커리큘럼까지 안내하는 대학생 수강 도우미입니다.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-2 font-semibold text-foreground">서비스</p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li>
                  <Link href="/search?q=" className="hover:text-foreground">
                    통합 검색
                  </Link>
                </li>
                <li>
                  <Link href="/industry" className="hover:text-foreground">
                    진로 분야 검색
                  </Link>
                </li>
                <li>
                  <Link href="/curriculum" className="hover:text-foreground">
                    AI 커리큘럼
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold text-foreground">회사</p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li>
                  <span className="cursor-default">서비스 소개</span>
                </li>
                <li>
                  <span className="cursor-default">이용약관</span>
                </li>
                <li>
                  <span className="cursor-default">개인정보처리방침</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold text-foreground">고객지원</p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li>
                  <span className="cursor-default">자주 묻는 질문</span>
                </li>
                <li>
                  <span className="cursor-default">문의하기</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
          © 2026 수강길잡이 · 본 화면은 프론트엔드 디자인 초안이며 표시된 데이터는
          예시입니다.
        </p>
      </div>
    </footer>
  )
}
