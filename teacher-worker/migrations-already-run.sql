-- Run ONCE on the live database (27 Dec 2026): writes down that migrations 002 to 013 were already run by hand.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations-already-run.sql
-- From then on  npm run db:migrate  runs only the new ones (014, 015, ...), and the GitHub deploy does it by itself before each deploy.
CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL);
INSERT OR IGNORE INTO d1_migrations (name) VALUES ('002-stats.sql'), ('003-likes.sql'), ('004-usage.sql'), ('005-analytics.sql'), ('006-dashboard.sql'), ('007-private.sql'), ('008-games.sql'), ('009-result-mail.sql'), ('010-result-parts.sql'), ('011-game-race.sql'), ('011-student-email.sql'), ('012-student-page.sql'), ('013-learners.sql');
