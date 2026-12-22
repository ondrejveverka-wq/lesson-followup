-- Run once on the live database (Quiz Live "race" mode: every student goes through the questions at their own pace).
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/011-game-race.sql
ALTER TABLE games ADD COLUMN mode TEXT NOT NULL DEFAULT 'live';
ALTER TABLE gplayers ADD COLUMN pq INTEGER NOT NULL DEFAULT 0;
ALTER TABLE gplayers ADD COLUMN pstart INTEGER NOT NULL DEFAULT 0;
