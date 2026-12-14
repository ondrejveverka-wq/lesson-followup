-- Run once on the live database (13 Dec 2026): opens and average score per homework link.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/002-stats.sql
ALTER TABLE shares ADD COLUMN opens INTEGER NOT NULL DEFAULT 0;
ALTER TABLE shares ADD COLUMN last_open_at INTEGER;
ALTER TABLE shares ADD COLUMN score_n INTEGER NOT NULL DEFAULT 0;
ALTER TABLE shares ADD COLUMN score_sum REAL NOT NULL DEFAULT 0;
