-- 22 Dec 2026: optional e-mail per student, only for the teacher (pre-fills the mail when giving homework)
ALTER TABLE students ADD COLUMN email TEXT NOT NULL DEFAULT '';
