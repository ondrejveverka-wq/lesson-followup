-- Run once on the live database (22 Dec 2026): private mode (nickname and note per student, homework for one student).
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/007-private.sql
ALTER TABLE students ADD COLUMN nick TEXT NOT NULL DEFAULT '';
ALTER TABLE students ADD COLUMN note TEXT NOT NULL DEFAULT '';
ALTER TABLE shares ADD COLUMN student_id TEXT;   -- a link made for one student (they are not asked "who are you?")
