-- Run once on the live database (Quiz Live, class game): rooms, players and answers. Everything is deleted after 24 hours.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/008-games.sql
CREATE TABLE IF NOT EXISTS games (
  code TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, ex_id TEXT NOT NULL DEFAULT '', title TEXT NOT NULL DEFAULT '',
  n INTEGER NOT NULL, secs INTEGER NOT NULL DEFAULT 20, qs TEXT NOT NULL, key TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'lobby', qi INTEGER NOT NULL DEFAULT -1, qstart INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, icon TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS games_created ON games(created_at);
CREATE TABLE IF NOT EXISTS gplayers (
  code TEXT NOT NULL, pid TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, correct INTEGER NOT NULL DEFAULT 0,
  ms INTEGER NOT NULL DEFAULT 0, leaves INTEGER NOT NULL DEFAULT 0, penalty INTEGER NOT NULL DEFAULT 0, lq INTEGER NOT NULL DEFAULT -1,
  joined_at INTEGER NOT NULL, PRIMARY KEY (code, pid)
);
CREATE TABLE IF NOT EXISTS ganswers (
  code TEXT NOT NULL, pid TEXT NOT NULL, q INTEGER NOT NULL, choice INTEGER NOT NULL, ok INTEGER NOT NULL, pts INTEGER NOT NULL, ms INTEGER NOT NULL,
  PRIMARY KEY (code, pid, q)
);
