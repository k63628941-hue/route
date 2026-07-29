# Sprint 2 — F1 리뷰 CRUD (AI 제외)

> 상태: ⬜ 예정
> Phase: Phase 1 (MVP)
> 선행 스프린트: [1. 기반 인프라 구축](./01-foundation.md)
> 시작/종료일: _(팀이 직접 기입)_

## 목표
AI 요약 없이, 리뷰 작성·저장·조회와 해시태그 빈도 표시까지 실제 DB 기반으로 동작하게 만든다. `review-composer`, `review-list`, `course-badges` 컴포넌트를 mock-data에서 실제 API 연동으로 전환한다.

## 범위

### 포함
- 리뷰 작성 API (별점 + 자유 텍스트 + 사전 정의 해시태그 다중 선택)
- 리뷰 어뷰징 필터링 기초 로직 (반복 게시, 극단적 평점 테러 탐지)
- 해시태그별 언급 빈도(%) 계산 API
- 프론트 컴포넌트 실제 연동

### 제외 (다음 스프린트에서)
- AI 해시태그 추천 (Sprint 3)
- AI 요약 생성 (Sprint 3)
- "호불호가 갈리는 강의" 판별 (요약 로직에 포함되므로 Sprint 3)

## 작업 항목

### DB — `db-architect` 에이전트
- [ ] Review 테이블에 어뷰징 탐지용 컬럼 확정 (`author_hash`, `flagged_at` 등, `neon-schema-migrations` 스킬 참고)

### 백엔드 — `backend-logic` 에이전트, `review-ai-summary` 스킬(요구사항 참고용)
- [ ] `POST /reviews` (또는 Server Action): 별점+본문+해시태그 저장
- [ ] 어뷰징 필터링: 동일 사용자 반복/도배성 리뷰 탐지, 극단적 평점 테러 탐지 — 판별 규칙은 `review-ai-summary` 스킬의 제약을 따르되 구체 임계값은 확인 필요
- [ ] 해시태그별 언급 빈도(%) 계산 쿼리/엔드포인트 (`(태그 달린 리뷰 수) / (전체 리뷰 수) * 100`)

### 프론트 — `nextjs-ui` 에이전트
- [ ] `components/review-composer.tsx`: 실제 API 호출로 전환, 다중 해시태그 선택 UI 유지
- [ ] `components/review-list.tsx`: mock-data 대신 실제 리뷰 목록 조회
- [ ] `components/course-badges.tsx`: 실제 빈도 계산 결과로 표시

## 완료 조건 (Definition of Done)
- [ ] 실제 리뷰 작성 → 저장 → 목록 조회까지 mock-data 경유 없이 end-to-end로 동작한다
- [ ] 해시태그 다중 선택이 저장/조회 시 정확히 유지된다 (PRD F1 완료조건 일부)
- [ ] 해시태그별 언급 빈도가 과목 상세 페이지에 표시된다 (PRD F1 완료조건 일부)
- [ ] 어뷰징 필터링 로직에 대한 테스트 케이스(반복 게시, 평점 테러)가 통과한다
- [ ] `course-badges`, `review-list`, `review-composer`가 더 이상 `lib/mock-data.ts`의 Review/hashtag 관련 데이터를 import하지 않는다

## 확인 필요 사항 (사용자 결정 대기)
- 어뷰징 판별 구체 규칙 (예: 동일 사용자 몇 회 이상/몇 분 내 반복을 도배로 볼지)
- 리뷰 삭제/수정 기능을 이 스프린트 범위에 포함할지 (PRD에 명시 안 됨 — 필요 시 범위 추가)
