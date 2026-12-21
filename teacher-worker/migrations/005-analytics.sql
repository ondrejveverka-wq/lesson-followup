-- Run once on the live database (21 Dec 2026): exact counts for the owner's Analytics tab.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/005-analytics.sql
-- One row per (homework link, student device). The device id is a random string made by the student's browser; it holds no name.
CREATE TABLE IF NOT EXISTS link_devices (code TEXT NOT NULL, did TEXT NOT NULL, opened_at INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (code, did));
-- Exercises a signed-in teacher opened / finished themselves, per day.
CREATE TABLE IF NOT EXISTS teacher_use (teacher_id TEXT NOT NULL, day TEXT NOT NULL, opens INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (teacher_id, day));
