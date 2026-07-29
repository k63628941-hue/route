# Sprint 1 — 기반 인프라 구축

> 상태: ⬜ 예정
> Phase: 사전작업 (Phase 1 착수 전 필수)
> 선행 스프린트: 없음
> 시작/종료일: _(팀이 직접 기입)_

## 목표
실제 DB/배포 파이프라인을 갖춰서, 이후 모든 스프린트가 `lib/mock-data.ts` 대신 실제 데이터로 개발될 수 있는 상태를 만든다. 이 스프린트가 끝나기 전까지는 F1~F4 기능 개발에 착수하지 않는다.

## 범위

### 포함
- ORM 선택 및 설정
- Neon 프로젝트 생성, Vercel-Neon 연동
- 핵심 엔티티 스키마 마이그레이션 (Course, FieldTag, IndustryTag, Review, Summary, User, Curriculum)
- `lib/mock-data.ts`의 데이터를 실제 시드 스크립트로 이관 (더미 데이터로 계속 사용하되 DB 기반으로 전환)
- 환경변수 체계 정리 (`DATABASE_URL` 등)

### 제외
- AI/LLM 연동 (Sprint 3에서 벤더 결정 포함해 진행)
- pgvector 활용 로직 (확장 자체는 이 스프린트에서 켜두되, 실제 임베딩 파이프라인은 Sprint 6)
- 실제 학교 데이터 연동 (PRD 비목표 — 더미 데이터로 계속 진행)

## 작업 항목

### DB/스키마 — `db-architect` 에이전트, `neon-schema-migrations` 스킬
- [ ] ORM 결정 (Prisma vs Drizzle) — **사용자 확인 필요**, 임의 선택 금지
- [ ] Neon 프로젝트 생성 (dev/preview/prod 브랜치 전략 확정)
- [ ] 핵심 엔티티 7종 마이그레이션 작성 (`neon-schema-migrations` 스킬의 표 그대로 반영)
- [ ] `CREATE EXTENSION IF NOT EXISTS vector;` 포함 (F3/F4에서 바로 쓸 수 있게 미리 활성화)
- [ ] Curriculum `(department, admission_year)` 버전 관리 유니크 제약 반영
- [ ] `lib/mock-data.ts` → 시드 스크립트(`scripts/seed.ts` 등) 변환, 반복 실행 안전하게 작성

### 배포/인프라 — `vercel-neon-deployment` 스킬
- [ ] Vercel 프로젝트에 Neon 네이티브 통합 연결 (Preview 배포 ↔ Neon 브랜치 자동 생성 확인)
- [ ] pooled/direct 연결 문자열 환경변수 분리 및 문서화
- [ ] 서버리스 드라이버(또는 커넥션 풀링) 적용 방식 결정

### 백엔드 — `backend-logic` 에이전트
- [ ] Route Handler에서 DB 접근하는 공용 클라이언트/헬퍼 초기 구조 마련 (이후 모든 스프린트가 이걸 재사용)

## 완료 조건 (Definition of Done)
- [ ] `pnpm dev` 실행 시 실제 Neon DB에 연결되어 시드 데이터가 조회된다 (mock-data.ts를 거치지 않고)
- [ ] 마이그레이션을 새 Neon 브랜치에서 처음부터 실행해도 에러 없이 성공한다 (idempotent 확인)
- [ ] Vercel Preview 배포 시 격리된 Neon 브랜치가 자동 생성되는 것을 1회 이상 실제로 확인했다
- [ ] ORM과 연결 방식(pooled/direct)이 `CLAUDE.md`에 "결정됨"으로 갱신되어 있다

## 확인 필요 사항 (사용자 결정 대기)
- ORM: Prisma vs Drizzle
- Neon 브랜치 전략 (dev/prod 분리 방식)
- 시드 데이터 규모 (현재 mock-data.ts 5개 과목 수준을 유지할지, 더 늘릴지)
