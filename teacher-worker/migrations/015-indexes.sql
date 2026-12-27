-- Indexes for the public routes (/class/<id>/homework, /my/<token>, /h/<code>) that look rows up by group or student.
-- Safe to run twice. Run:  npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/015-indexes.sql
CREATE INDEX IF NOT EXISTS shares_group ON shares(group_id, created_at);
CREATE INDEX IF NOT EXISTS shares_student ON shares(student_id);
CREATE INDEX IF NOT EXISTS students_group ON students(group_id);
