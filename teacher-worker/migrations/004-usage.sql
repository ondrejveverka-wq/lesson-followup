-- Run once on the live database (18 Dec 2026): how many times each exercise/lesson was opened and finished (anonymous counts).
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/004-usage.sql
CREATE TABLE IF NOT EXISTS usage (k TEXT PRIMARY KEY, opens INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0);
