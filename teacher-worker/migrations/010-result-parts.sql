-- 22 Dec 2026: one result per exercise inside a playlist link (JSON map: exercise id -> {t, r, n, m, s, at})
ALTER TABLE results ADD COLUMN parts TEXT NOT NULL DEFAULT '{}';
