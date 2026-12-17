-- Run once on the live database (17 Dec 2026): likes and dislikes with public counts.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/003-likes.sql
CREATE TABLE IF NOT EXISTS likes (k TEXT NOT NULL, vid TEXT NOT NULL, v INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (k, vid));
