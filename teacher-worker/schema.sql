-- Teacher accounts for lessonfollowup.com (Cloudflare D1 = SQLite).
-- Run once:  npx wrangler d1 execute lessonfollowup-teachers --remote --file=schema.sql
-- Student results are NOT stored: they are e-mailed to the teacher and only counted.

CREATE TABLE IF NOT EXISTS teachers (
  id            TEXT PRIMARY KEY,          -- Google account id ("sub")
  email         TEXT NOT NULL,
  name          TEXT NOT NULL DEFAULT '',
  created_at    INTEGER NOT NULL,          -- unix seconds
  last_login_at INTEGER NOT NULL,
  news_ok       INTEGER NOT NULL DEFAULT 0, -- 1 = ticked "send me occasional news"
  news_ok_at    INTEGER
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash  TEXT PRIMARY KEY,            -- SHA-256 of the token; the token itself is only in the teacher's browser
  teacher_id  TEXT NOT NULL,
  expires_at  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_teacher ON sessions(teacher_id);

CREATE TABLE IF NOT EXISTS shares (
  code          TEXT PRIMARY KEY,          -- 8 letters/digits, goes into the link as ?h=
  teacher_id    TEXT NOT NULL,
  kind          TEXT NOT NULL DEFAULT 'exercise', -- exercise | playlist
  title         TEXT NOT NULL,
  url           TEXT NOT NULL,
  label         TEXT NOT NULL DEFAULT '',  -- e.g. "3.B Tuesday"
  created_at    INTEGER NOT NULL,
  active        INTEGER NOT NULL DEFAULT 1,
  sends         INTEGER NOT NULL DEFAULT 0,
  last_send_at  INTEGER,
  opens         INTEGER NOT NULL DEFAULT 0, -- students who opened the link (one per device per day)
  last_open_at  INTEGER,
  score_n       INTEGER NOT NULL DEFAULT 0, -- results that came with a score
  score_sum     REAL NOT NULL DEFAULT 0     -- sum of right/total, for the average (no names or answers kept)
);
CREATE INDEX IF NOT EXISTS shares_teacher ON shares(teacher_id, created_at);

-- Rate-limit counters (rows expire; the daily cron deletes old ones).
CREATE TABLE IF NOT EXISTS counters (
  k    TEXT PRIMARY KEY,
  n    INTEGER NOT NULL,
  exp  INTEGER NOT NULL
);

-- Only used when DEV_OUTBOX = "1" (local tests): e-mails are written here instead of being sent.
CREATE TABLE IF NOT EXISTS outbox (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  to_addr  TEXT NOT NULL,
  subject  TEXT NOT NULL,
  body     TEXT NOT NULL,
  at       INTEGER NOT NULL
);

-- Likes and dislikes (17 Dec 2026)
CREATE TABLE IF NOT EXISTS likes (k TEXT NOT NULL, vid TEXT NOT NULL, v INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (k, vid));
-- Anonymous usage counts (18 Dec 2026)
CREATE TABLE IF NOT EXISTS usage (k TEXT PRIMARY KEY, opens INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0);

-- Exact analytics for the owner (21 Dec 2026)
CREATE TABLE IF NOT EXISTS link_devices (code TEXT NOT NULL, did TEXT NOT NULL, opened_at INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (code, did));
-- Exercises a signed-in teacher opened / finished themselves, per day.
CREATE TABLE IF NOT EXISTS teacher_use (teacher_id TEXT NOT NULL, day TEXT NOT NULL, opens INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (teacher_id, day));

-- Homework dashboard (21 Dec 2026): mode, classes, students, results
ALTER TABLE teachers ADD COLUMN mode TEXT;          -- NULL = not chosen yet, 'private' = own students, 'school' = classes
ALTER TABLE shares ADD COLUMN group_id TEXT;        -- the class a homework link is for (optional)
-- A class or group of students. Belongs to one teacher.
CREATE TABLE IF NOT EXISTS groups (id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, name TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS groups_teacher ON groups(teacher_id);
-- A student on a teacher's list: a first name (and initial), no e-mail, no account. group_id is optional.
CREATE TABLE IF NOT EXISTS students (id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, group_id TEXT, name TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS students_teacher ON students(teacher_id, group_id);
-- The latest result of one student on one homework link. Forgotten after 90 days by the daily cron.
CREATE TABLE IF NOT EXISTS results (code TEXT NOT NULL, student_id TEXT NOT NULL, right_n INTEGER NOT NULL, total INTEGER NOT NULL, wrong INTEGER NOT NULL, mistakes TEXT NOT NULL DEFAULT '[]', secs INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 1, first_at INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (code, student_id));
CREATE INDEX IF NOT EXISTS results_student ON results(student_id);
CREATE INDEX IF NOT EXISTS results_at ON results(at);

-- Private mode (22 Dec 2026)
ALTER TABLE students ADD COLUMN nick TEXT NOT NULL DEFAULT '';
ALTER TABLE students ADD COLUMN note TEXT NOT NULL DEFAULT '';
ALTER TABLE shares ADD COLUMN student_id TEXT;   -- a link made for one student (they are not asked "who are you?")

-- Quiz Live, class game (22 Dec 2026)
CREATE TABLE IF NOT EXISTS games (
  code TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, ex_id TEXT NOT NULL DEFAULT '', title TEXT NOT NULL DEFAULT '',
  n INTEGER NOT NULL, secs INTEGER NOT NULL DEFAULT 20, qs TEXT NOT NULL, key TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'lobby', qi INTEGER NOT NULL DEFAULT -1, qstart INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, icon TEXT NOT NULL DEFAULT '', mode TEXT NOT NULL DEFAULT 'live'
);
CREATE INDEX IF NOT EXISTS games_created ON games(created_at);
CREATE TABLE IF NOT EXISTS gplayers (
  code TEXT NOT NULL, pid TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, correct INTEGER NOT NULL DEFAULT 0,
  ms INTEGER NOT NULL DEFAULT 0, leaves INTEGER NOT NULL DEFAULT 0, penalty INTEGER NOT NULL DEFAULT 0, lq INTEGER NOT NULL DEFAULT -1,
  joined_at INTEGER NOT NULL, pq INTEGER NOT NULL DEFAULT 0, pstart INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (code, pid)
);
CREATE TABLE IF NOT EXISTS ganswers (
  code TEXT NOT NULL, pid TEXT NOT NULL, q INTEGER NOT NULL, choice INTEGER NOT NULL, ok INTEGER NOT NULL, pts INTEGER NOT NULL, ms INTEGER NOT NULL,
  PRIMARY KEY (code, pid, q)
);

-- Result e-mails can be switched off (22 Dec 2026)
ALTER TABLE teachers ADD COLUMN results_email INTEGER NOT NULL DEFAULT 1;

-- 22 Dec 2026 (migration 010): one result per exercise inside a playlist link
ALTER TABLE results ADD COLUMN parts TEXT NOT NULL DEFAULT '{}';

-- 22 Dec 2026 (migration 011): optional student e-mail, only for the teacher
ALTER TABLE students ADD COLUMN email TEXT NOT NULL DEFAULT '';

-- 24 Dec 2026 (migration 012): a private page per student
ALTER TABLE students ADD COLUMN token TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS students_token ON students(token);

-- 26 Dec 2026 (migration 013): student accounts, progress synced across devices
CREATE TABLE IF NOT EXISTS learners (id TEXT PRIMARY KEY, email TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, last_login_at INTEGER NOT NULL, data TEXT NOT NULL DEFAULT '{}', data_at INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS learner_sessions (token_hash TEXT PRIMARY KEY, learner_id TEXT NOT NULL, expires_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS learner_sessions_l ON learner_sessions(learner_id);

-- migration 015
CREATE INDEX IF NOT EXISTS shares_group ON shares(group_id, created_at);
CREATE INDEX IF NOT EXISTS shares_student ON shares(student_id);
CREATE INDEX IF NOT EXISTS students_group ON students(group_id);

-- 27 Dec 2026 (migration 014): when a student joined their class
ALTER TABLE students ADD COLUMN group_at INTEGER;

-- 28 Dec 2026 (migration 016): the two e-mails of a learning road
CREATE TABLE IF NOT EXISTS road_mails (id TEXT PRIMARY KEY, email TEXT NOT NULL, topic TEXT NOT NULL, day TEXT NOT NULL, step INTEGER NOT NULL DEFAULT 0, fails INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, sent_at INTEGER NOT NULL DEFAULT 0, UNIQUE (email, topic));
CREATE INDEX IF NOT EXISTS road_mails_day ON road_mails(step, day);
CREATE TABLE IF NOT EXISTS road_stops (hash TEXT PRIMARY KEY, at INTEGER NOT NULL);

-- 29 Dec 2026 (migration 017): exercises finished without a homework link
CREATE TABLE IF NOT EXISTS practice (student_id TEXT NOT NULL, ex TEXT NOT NULL, day TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (student_id, ex, day));
CREATE INDEX IF NOT EXISTS practice_at ON practice(at);

-- This file already contains every migration below, so "wrangler d1 migrations apply" has nothing to do on a new database.
-- New migration = new file in migrations/, the same change in this file, and its name in this list (npm test checks it).
CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL);
INSERT OR IGNORE INTO d1_migrations (name) VALUES ('002-stats.sql'), ('003-likes.sql'), ('004-usage.sql'), ('005-analytics.sql'), ('006-dashboard.sql'), ('007-private.sql'), ('008-games.sql'), ('009-result-mail.sql'), ('010-result-parts.sql'), ('011-game-race.sql'), ('011-student-email.sql'), ('012-student-page.sql'), ('013-learners.sql'), ('014-group-since.sql'), ('015-indexes.sql'), ('016-road-mails.sql'), ('017-practice.sql');
