-- 24 Dec 2026: a private page per student (long random token in the link; shows only that student's homework)
ALTER TABLE students ADD COLUMN token TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS students_token ON students(token);
