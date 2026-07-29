# Sprint 6 — F3 데이터 기반 구축 (임베딩/pgvector)

> 상태: ⬜ 예정
> Phase: Phase 2
> 선행 스프린트: [5. Phase 1 통합 QA & 배포](./05-phase1-qa-release.md)
> 시작/종료일: _(팀이 직접 기입)_

## 목표
산업/진로 태그 체계와 임베딩 기반 연관도 스코어링 파이프라인을 구축한다. 이 스프린트는 데이터/배치 작업 중심이며, 사용자 대면 검색 UI는 다음 스프린트(7)에서 만든다.

## 범위

### 포함
- IndustryTag 테이블/시드 데이터 (반도체, AI·데이터사이언스 등)
- 과목 설명/키워드 임베딩 생성, `vector` 컬럼 저장
- 코사인 유사도 기반 연관도 배치 계산 → Course-IndustryTag 조인 테이블에 스코어 저장
- draft/confirmed 검수 상태 관리

### 제외
- 검색 API/UI (Sprint 7)
- 신조어/신산업 분야 확장 운영 프로세스의 실제 자동화 (문서화만 이번 스프린트, 자동화는 필요시 별도 백로그)

## 작업 항목

### DB — `db-architect` 에이전트, `neon-schema-migrations` 스킬
- [ ] IndustryTag 테이블 + Course-IndustryTag 조인 테이블(`연관도 스코어`, `status`) 마이그레이션
- [ ] `vector` 컬럼 및 `embedding_model` 문자열 컬럼 Course/IndustryTag에 추가

### AI — `ai-integration` 에이전트, `pgvector-embedding-search` 스킬
- [ ] provider-agnostic `embedText()` 구현 (Sprint 3에서 만든 LLM 클라이언트 구조 재사용)
- [ ] 과목 설명/강의계획서 키워드 임베딩 생성 배치 스크립트
- [ ] 산업 태그 정의 임베딩 생성
- [ ] 코사인 유사도 계산 → draft 상태로 연관도 스코어 저장 (매 요청 실시간 계산 금지, 배치 결과를 저장)

## 완료 조건 (Definition of Done)
- [ ] 최소 1개 이상의 산업 분야 태그에 대해 임베딩 기반 연관도 스코어가 실제로 계산·저장되어 있다
- [ ] 유사도 쿼리(`ORDER BY embedding <=> ...`)가 정상 동작하고 결과가 그럴듯하게 정렬된다 (예: "반도체" 태그로 반도체공정개론/반도체소자가 상위에 뜨는지 육안 확인)
- [ ] 연관도 스코어는 draft 상태로 저장되며, 검수 없이 바로 확정(confirmed)되지 않는다
- [ ] 임베딩 벡터에 `embedding_model` 값이 함께 기록되어 있다 (벤더 교체 대비)

## 확인 필요 사항 (사용자 결정 대기)
- 임베딩 모델/차원수 (LLM 벤더 선택에 종속 — Sprint 3 결정과 일치시킬지 별도로 정할지)
- 담당자 검수(draft→confirmed) 프로세스를 관리자 UI로 만들지, 수동으로 처리할지
