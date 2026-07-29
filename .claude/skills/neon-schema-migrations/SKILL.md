---
name: neon-schema-migrations
description: Neon(Serverless Postgres) 스키마·마이그레이션·시드 데이터 작업. Course/FieldTag/IndustryTag/Review/Summary/User/Curriculum 테이블 생성·변경, ORM(Prisma vs Drizzle) 선택, 학과 커리큘럼 더미 데이터 삽입, Neon 브랜칭·커넥션 풀링 설정 시 사용.
---

# Neon 스키마 & 마이그레이션 워크플로우 (수강길잡이)

## 핵심 엔티티 (PRD §9) — 새 테이블을 만들기 전에 이 목록과 겹치는지 먼저 확인

| 엔티티 | 주요 속성 | 설계 시 주의점 |
|---|---|---|
| Course | 과목코드, 과목명, 개설학과, 학점, 이수구분(전필/전선/교양), 강의계획서, 선수과목, 개설학기 | 선수과목은 자기참조 다대다(과목 간) 관계로 모델링 |
| FieldTag | 태그명, 상위분류(대분류-소분류), 연결된 과목 | Course와 다대다. 동의어 테이블 별도 필요 (수학 ↔ 수리과학) |
| IndustryTag | 태그명, 연결된 과목, 연관도 스코어 | Course와 다대다 + weight 컬럼. 임베딩 기반 스코어는 `pgvector-embedding-search` 스킬 참고 |
| Review | 과목ID, 작성자(익명), 평점, 본문, 해시태그, 작성 학기·연도 | 어뷰징 탐지용 `author_hash`, `flagged_at` 같은 컬럼 포함 |
| Summary | 과목ID, 요약 본문, 생성일시, 기반 리뷰 수 | 캐시 테이블. 매 조회마다 재생성 금지 — `review-ai-summary` 스킬 참고 |
| User | 익명 식별자, 학과(복수전공 포함), 학년, 관심 분야, 기이수 과목 | 개인정보 최소 수집 원칙 — 실명/학번 등 저장 금지 |
| Curriculum | 학과, 적용 입학년도, 전공필수 목록, 전공선택 최소학점, 졸업요건 | **연도별 버전 관리 필수** — 학과당 단일 row로 만들지 말 것 (`(학과, 입학년도)` 복합키) |

## ORM 결정 프로토콜
`package.json`에 Prisma/Drizzle이 아직 없다 (PRD §10.4, 오픈 이슈). 새로 스캐폴딩하기 전에:
1. 먼저 `package.json`과 기존 `lib/` 디렉토리를 확인해 이미 결정된 게 있는지 확인
2. 없다면 임의로 하나를 고르지 말고 사용자에게 확인

## 마이그레이션 작성 시 체크리스트
- [ ] `CREATE EXTENSION IF NOT EXISTS vector;` (pgvector) — IndustryTag/Course 임베딩용
- [ ] Curriculum은 `(department, admission_year)` 유니크 제약으로 버전 분리
- [ ] Review에 어뷰징 필터링용 컬럼(반복 게시 탐지, 극단 평점 플래그) 포함
- [ ] FieldTag/IndustryTag는 `status`(예: draft/confirmed) 컬럼 포함 — AI 1차 분류 후 담당자 검수 전까지는 draft (PRD §8.2, §8.3)
- [ ] 마이그레이션은 Neon 브랜치에서 반복 실행해도 안전하게 (idempotent) 작성

## Neon 서버리스 특성 반영
- **커넥션**: Route Handler는 매 요청마다 새 연결을 맺을 수 있으므로 서버리스 드라이버(`@neondatabase/serverless`) 또는 pooled 연결 문자열(`-pooler` 호스트) 사용을 우선 검토
- **콜드 스타트**: 비활성 시 scale-to-zero → 첫 요청 지연 가능. 트래픽 몰리는 시간대엔 최소 컴퓨트 유지 옵션을 배포 설정(코드 밖)에서 검토
- **프리뷰 브랜칭**: Vercel Preview 배포마다 격리된 Neon DB 브랜치가 자동 생성됨 — 브랜치별로 시드 데이터가 없을 수 있으니 마이그레이션에 시드 스크립트를 짝지어 관리 (자세한 배포 연동은 `vercel-neon-deployment` 스킬 참고)

## 더미 데이터 (PRD §8.4 명시 요구사항)
F4는 실제 학과 졸업요건 데이터 확보 전이므로, Curriculum/Course 시드 스크립트를 반드시 함께 작성한다 (예: 특정 학과 1~2개에 대해 전공필수/전공선택 최소학점/졸업요건을 더미로 인서트). 시드는 마이그레이션과 분리된 스크립트(`scripts/seed.ts` 등)로 관리해 반복 실행 가능하게 한다.
