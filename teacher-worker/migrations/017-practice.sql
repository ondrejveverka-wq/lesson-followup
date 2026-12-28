-- 29 Dec 2026: exercises a student finished on their own, without a homework link. One row per exercise and day, no score, no answers. Forgotten after 90 days, like results.
CREATE TABLE IF NOT EXISTS practice (student_id TEXT NOT NULL, ex TEXT NOT NULL, day TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (student_id, ex, day));
CREATE INDEX IF NOT EXISTS practice_at ON practice(at);
