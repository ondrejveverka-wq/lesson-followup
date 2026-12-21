-- Run once on the live database (21 Dec 2026): teacher mode, classes, students and results (homework dashboard).
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/006-dashboard.sql
ALTER TABLE teachers ADD COLUMN mode TEXT;          -- NULL = not chosen yet, 'private' = own students, 'school' = classes
ALTER TABLE shares ADD COLUMN group_id TEXT;        -- the class a homework link is for (optional)
-- A class or group of students. Belongs to one teacher.
CREATE TABLE IF NOT EXISTS groups (id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, name TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS groups_teacher ON groups(teacher_id);
-- A student on a teacher's list: a first name (and initial), no e-mail, no account. group_id is optional.
CREATE TABLE IF NOT EXISTS students (id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, group_id TEXT, name TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS students_teacher ON students(teacher_id, group_id);
-- The latest result of one student on one homework link. Forgotten after 90 days by the daily cron.
CREATE TABLE IF NOT EXISTS results (code TEXT NOT NULL, student_id TEXT NOT NULL, right_n INTEGER NOT NULL, total INTEGER NOT NULL, wrong INTEGER NOT NULL, mistakes TEXT NOT NULL DEFAULT '[]', secs INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 1, first_at INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (code, student_id));
CREATE INDEX IF NOT EXISTS results_student ON results(student_id);
CREATE INDEX IF NOT EXISTS results_at ON results(at);
