# Sprint 4 — F2 분야 통합 검색

> 상태: ⬜ 예정
> Phase: Phase 1 (MVP)
> 선행 스프린트: [1. 기반 인프라 구축](./01-foundation.md) (F1과 병행 가능 — Sprint 2/3과 독립)
> 시작/종료일: _(팀이 직접 기입)_

## 목표
검색어가 과목명에 포함된 결과와, 학문분야(카테고리)가 일치하는 결과를 함께·구분해서 보여주는 F2를 완성한다. `hero-search`, `search-results` 컴포넌트를 실제 API로 전환한다.

## 범위

### 포함
- 학문분야 대분류-소분류 taxonomy 및 동의어 사전 테이블
- 과목-분야 태깅 (AI 1차 분류 + 검수 상태 필드, 실제 검수 UI는 범위 확인 필요)
- 검색 API: `nameMatches` / `fieldMatches` 이중 결과
- 필터·정렬 (학점, 학년, 개설학과, 평점, 리뷰 수)

### 제외
- 산업/진로 태그 기반 검색 (F3, Sprint 6~7)
- pgvector 기반 분야 매칭 고도화 (PRD상 향후 과제 — 이 스프린트는 join 테이블 방식만)

## 작업 항목

### DB — `db-architect` 에이전트, `neon-schema-migrations`/`dual-field-search` 스킬
- [ ] FieldTag 테이블 (대분류-소분류) + 동의어 테이블 마이그레이션
- [ ] Course-FieldTag 다대다 조인 테이블, `status`(draft/confirmed) 컬럼
- [ ] 초기 taxonomy 더미 데이터 삽입 (PRD 예시: 자연과학 > 수학 > 해석학/대수학/통계학 등)

### AI — `ai-integration` 에이전트
- [ ] 과목명·강의계획서 기반 분야 1차 분류 배치 작업 (draft 상태로 저장)

### 백엔드 — `backend-logic` 에이전트, `dual-field-search` 스킬
- [ ] 검색 API: 과목명/설명 텍스트 매칭 + 분야 태그 매칭(동의어 확장 포함)을 분리된 배열로 응답
- [ ] 필터·정렬 파라미터 처리 (학점/학년/개설학과/평점/리뷰수), 두 결과 섹션 모두에 동일 적용

### 프론트 — `nextjs-ui` 에이전트
- [ ] `components/hero-search.tsx`, `components/search-results.tsx`: 실제 API 연동, "과목명 일치"/"분야: X" 섹션 구분 표시
- [ ] 필터/정렬 UI 연동

## 완료 조건 (Definition of Done) — PRD §8.2 완료조건 전체
- [ ] 검색어가 과목명에 포함된 결과와 분야가 일치하는 결과가 모두 노출된다
- [ ] 두 결과 유형이 구분되어 표시된다
- [ ] 필터·정렬 옵션이 정상 동작한다

## 확인 필요 사항 (사용자 결정 대기)
- 분야 태그 검수(담당자 확정) 절차를 이번 스프린트에서 관리자 UI로 만들지, 수동 DB 작업으로 대체할지
- 동의어 사전 초기 데이터를 누가/어떻게 만들지 (팀 직접 작성 vs AI 생성 후 검수)
