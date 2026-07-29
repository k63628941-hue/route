---
name: pgvector-embedding-search
description: pgvector 기반 임베딩 유사도 검색 구현. F3 산업/진로 분야 키워드-과목 연관도 스코어링, F2 고도화(분야 매칭 임베딩화)에 사용. 과목 설명/키워드 임베딩 생성, 벡터 컬럼·인덱스 설계, 코사인 유사도 쿼리, 담당자 검수 플로우 작업 시 사용.
---

# pgvector 임베딩 유사도 검색 (수강길잡이)

## 적용 범위 (PRD §8.3, §10.3)
- **F3 (1차 목표)**: 과목 설명·강의계획서 키워드를 임베딩 → 산업/진로 태그(반도체, AI·데이터사이언스 등) 임베딩과 코사인 유사도로 연관도 스코어링
- **F2 (향후 고도화)**: 학문분야 매칭을 join 테이블에서 임베딩 유사도로 대체/보강 — MVP에서는 join 테이블 방식이 우선이므로, 이 스킬은 F2에는 "향후" 작업으로만 적용

## 임베딩 생성 원칙
- 임베딩 호출은 **서버 사이드에서만** (`ai-integration` 에이전트가 소유하는 `embedText()` 같은 provider-agnostic 인터페이스를 통해) — 클라이언트에서 직접 호출 금지
- 벤더 미확정 상태이므로(PRD §10.4) 벡터 컬럼에는 값뿐 아니라 `embedding_model` 같은 문자열 컬럼도 같이 저장 — 나중에 벤더를 바꾸면 재임베딩 대상 식별 가능

## 스키마 패턴
```sql
-- 과목 임베딩
ALTER TABLE course ADD COLUMN embedding vector(1536); -- 차원수는 실제 임베딩 모델에 맞게 조정
ALTER TABLE course ADD COLUMN embedding_model text;

-- 산업 태그도 동일하게 임베딩 보유
ALTER TABLE industry_tag ADD COLUMN embedding vector(1536);
ALTER TABLE industry_tag ADD COLUMN embedding_model text;
```
인덱스는 데이터량이 커진 뒤 `ivfflat` 또는 `hnsw`로 추가 (초기 더미 데이터 규모에서는 인덱스 없이도 무방, 조기 최적화 금지).

## 유사도 쿼리 패턴
```sql
SELECT course.id, 1 - (course.embedding <=> industry_tag.embedding) AS relevance_score
FROM course, industry_tag
WHERE industry_tag.id = $1
ORDER BY course.embedding <=> industry_tag.embedding
LIMIT 50;
```
`<=>`는 코사인 거리이므로 정렬은 오름차순(거리가 가까운 순 = 연관도 높은 순).

## 연산 시점 — 매 요청마다 계산하지 않는다
- 산업 태그-과목 연관도는 과목이 추가/변경되거나 새 산업 태그가 생길 때 배치로 계산해 `IndustryTag`-`Course` 조인 테이블에 `연관도 스코어`로 **저장**한다 (PRD §9)
- 검색 API는 저장된 스코어를 조회만 하고, 실시간 임베딩 계산은 하지 않는다 (F4처럼 사용자별 실시간 요청이 필요한 경우 제외)

## 검수 플로우 (PRD §8.3 요구사항)
AI가 계산한 연관도는 **초안(draft)** 상태로 저장하고, 담당자 검수를 거쳐 확정(`status = confirmed`)되기 전까지는 정식 태그로 노출하지 않는다. `neon-schema-migrations` 스킬에서 정의한 `status` 컬럼과 연결.

## 신조어/신산업 분야 확장 (PRD §8.3 edge case)
새 산업 분야 태그가 생기면: 1) 태그 정의 텍스트 임베딩 생성 → 2) 기존 전체 과목과 유사도 배치 계산 → 3) draft 저장 → 4) 담당자 검수. 이 파이프라인을 반복 가능한 스크립트로 만들어 둘 것 (수동 SQL 반복 금지).
