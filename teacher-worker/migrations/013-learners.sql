-- 26 Dec 2026: student accounts (Google sign-in) to keep streak, My words and mistakes across devices.
CREATE TABLE IF NOT EXISTS learners (id TEXT PRIMARY KEY, email TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, last_login_at INTEGER NOT NULL, data TEXT NOT NULL DEFAULT '{}', data_at INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS learner_sessions (token_hash TEXT PRIMARY KEY, learner_id TEXT NOT NULL, expires_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS learner_sessions_l ON learner_sessions(learner_id);
