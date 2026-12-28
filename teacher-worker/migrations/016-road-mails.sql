-- 28 Dec 2026: the two e-mails of a learning road (src/roads.js), and the addresses (only a hash) that do not want them.
CREATE TABLE IF NOT EXISTS road_mails (id TEXT PRIMARY KEY, email TEXT NOT NULL, topic TEXT NOT NULL, day TEXT NOT NULL, step INTEGER NOT NULL DEFAULT 0, fails INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, sent_at INTEGER NOT NULL DEFAULT 0, UNIQUE (email, topic));
CREATE INDEX IF NOT EXISTS road_mails_day ON road_mails(step, day);
CREATE TABLE IF NOT EXISTS road_stops (hash TEXT PRIMARY KEY, at INTEGER NOT NULL);
