-- 27 Dec 2026: when a pupil joined their class (so a new pupil is not shown as late for homework given before). Empty = always, as before.
ALTER TABLE students ADD COLUMN group_at INTEGER;
