import { sql } from "drizzle-orm"
import {
  doublePrecision,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core"

// 핵심 엔티티 스키마 (PRD §9, .claude/skills/neon-schema-migrations 기준)
// Sprint 1 범위: 7개 핵심 엔티티 테이블 정의. IndustryTag의 임베딩 컬럼(vector)은
// Sprint 6(F3 데이터 기반 구축)에서 추가한다 — 여기서는 relevanceScore만 nullable로 둔다.

export const requirementTypeEnum = pgEnum("requirement_type", [
  "전공필수",
  "전공선택",
  "교양",
])

export const tagStatusEnum = pgEnum("tag_status", ["draft", "confirmed"])

export const userDepartmentRelationEnum = pgEnum("user_department_relation", [
  "primary",
  "double_major",
  "minor",
])

// ── Course ──────────────────────────────────────────────
export const course = pgTable("course", {
  id: uuid("id").defaultRandom().primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  department: text("department").notNull(),
  professor: text("professor"),
  credits: integer("credits").notNull(),
  requirementType: requirementTypeEnum("requirement_type").notNull(),
  syllabus: text("syllabus"),
  semesterOffered: text("semester_offered"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// 선수과목 관계 (자기참조 다대다) — F4 학점계산 엔진(Sprint 8)에서 사용
export const coursePrerequisite = pgTable(
  "course_prerequisite",
  {
    courseId: uuid("course_id")
      .notNull()
      .references(() => course.id, { onDelete: "cascade" }),
    prerequisiteCourseId: uuid("prerequisite_course_id")
      .notNull()
      .references(() => course.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.courseId, t.prerequisiteCourseId] })],
)

// ── FieldTag (학문분야, F2) ─────────────────────────────
export const fieldTag = pgTable("field_tag", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  parentCategory: text("parent_category").notNull(), // 대분류 (예: 자연과학)
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// 분야명 동의어 (예: 수학 ↔ 수리과학) — F2 검색 시 검색어 확장에 사용
export const fieldTagSynonym = pgTable("field_tag_synonym", {
  id: uuid("id").defaultRandom().primaryKey(),
  fieldTagId: uuid("field_tag_id")
    .notNull()
    .references(() => fieldTag.id, { onDelete: "cascade" }),
  synonym: text("synonym").notNull(),
})

export const courseFieldTag = pgTable(
  "course_field_tag",
  {
    courseId: uuid("course_id")
      .notNull()
      .references(() => course.id, { onDelete: "cascade" }),
    fieldTagId: uuid("field_tag_id")
      .notNull()
      .references(() => fieldTag.id, { onDelete: "cascade" }),
    // AI 1차 분류는 draft로 들어오고, 담당자 검수 후 confirmed로 전환 (PRD §8.2)
    status: tagStatusEnum("status").notNull().default("draft"),
  },
  (t) => [primaryKey({ columns: [t.courseId, t.fieldTagId] })],
)

// ── IndustryTag (산업/진로 분야, F3) ────────────────────
export const industryTag = pgTable("industry_tag", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const courseIndustryTag = pgTable(
  "course_industry_tag",
  {
    courseId: uuid("course_id")
      .notNull()
      .references(() => course.id, { onDelete: "cascade" }),
    industryTagId: uuid("industry_tag_id")
      .notNull()
      .references(() => industryTag.id, { onDelete: "cascade" }),
    // Sprint 6에서 pgvector 코사인 유사도로 채움. 그 전까지는 null.
    relevanceScore: doublePrecision("relevance_score"),
    status: tagStatusEnum("status").notNull().default("draft"),
  },
  (t) => [primaryKey({ columns: [t.courseId, t.industryTagId] })],
)

// ── Review (F1) ──────────────────────────────────────────
export const review = pgTable("review", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id")
    .notNull()
    .references(() => course.id, { onDelete: "cascade" }),
  // 실명/학번 대신 익명 해시만 저장 (PRD §9 최소 개인정보 수집 원칙)
  authorHash: text("author_hash").notNull(),
  rating: integer("rating").notNull(), // 1~5
  body: text("body").notNull(),
  hashtags: text("hashtags")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  semester: text("semester").notNull(),
  // 어뷰징 필터링 (Sprint 2) — 반복 게시/평점 테러 탐지 시 채움
  flaggedAt: timestamp("flagged_at"),
  flagReason: text("flag_reason"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// ── Summary (F1 AI 요약 캐시) ────────────────────────────
export const summary = pgTable("summary", {
  courseId: uuid("course_id")
    .primaryKey()
    .references(() => course.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  basedOnReviewCount: integer("based_on_review_count").notNull(),
  generatedAt: timestamp("generated_at").defaultNow().notNull(),
})

// ── User (익명 사용자) ───────────────────────────────────
export const appUser = pgTable("app_user", {
  id: uuid("id").defaultRandom().primaryKey(),
  grade: integer("grade"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// 복수전공/부전공 포함 다중 학과 소속
export const userDepartment = pgTable(
  "user_department",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => appUser.id, { onDelete: "cascade" }),
    department: text("department").notNull(),
    relation: userDepartmentRelationEnum("relation").notNull().default("primary"),
  },
  (t) => [primaryKey({ columns: [t.userId, t.department] })],
)

export const userCompletedCourse = pgTable(
  "user_completed_course",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => appUser.id, { onDelete: "cascade" }),
    courseId: uuid("course_id")
      .notNull()
      .references(() => course.id, { onDelete: "cascade" }),
    semesterTaken: text("semester_taken"),
  },
  (t) => [primaryKey({ columns: [t.userId, t.courseId] })],
)

export const userInterestField = pgTable(
  "user_interest_field",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => appUser.id, { onDelete: "cascade" }),
    industryTagId: uuid("industry_tag_id")
      .notNull()
      .references(() => industryTag.id, { onDelete: "cascade" }),
    priority: integer("priority").notNull().default(1),
  },
  (t) => [primaryKey({ columns: [t.userId, t.industryTagId] })],
)

// ── Curriculum (학과 커리큘럼, F4) ───────────────────────
// (department, admissionYear) 조합으로 버전 관리 — "최신"을 가정하지 않는다.
// 더미 졸업요건 데이터는 Sprint 8에서 채운다 (PRD §8.4 명시 요구사항).
export const curriculum = pgTable(
  "curriculum",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    department: text("department").notNull(),
    admissionYear: integer("admission_year").notNull(),
    totalCreditsRequired: integer("total_credits_required").notNull(),
    majorElectiveMinCredits: integer("major_elective_min_credits").notNull(),
    generalEducationMinCredits: integer("general_education_min_credits").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [unique().on(t.department, t.admissionYear)],
)

export const curriculumRequiredCourse = pgTable(
  "curriculum_required_course",
  {
    curriculumId: uuid("curriculum_id")
      .notNull()
      .references(() => curriculum.id, { onDelete: "cascade" }),
    courseId: uuid("course_id")
      .notNull()
      .references(() => course.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.curriculumId, t.courseId] })],
)
