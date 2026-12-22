-- Run once on the live database (22 Dec 2026): teacher can switch result e-mails off.
--   npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/009-result-mail.sql
ALTER TABLE teachers ADD COLUMN results_email INTEGER NOT NULL DEFAULT 1;
