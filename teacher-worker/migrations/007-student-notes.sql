-- Run once on the live database (22 Dec 2026): private mode student table.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/007-student-notes.sql
ALTER TABLE students ADD COLUMN nick TEXT;   -- nickname, only the teacher sees it
ALTER TABLE students ADD COLUMN note TEXT;   -- the teacher's private note about the student
-- "I gave this homework to this student" (for links that have no class). Class links use the class list instead.
CREATE TABLE IF NOT EXISTS assigned (code TEXT NOT NULL, student_id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (code, student_id));
CREATE INDEX IF NOT EXISTS assigned_student ON assigned(student_id);
