/* Checks that a database made from schema.sql has every migration in it, and that an older live database gets exactly the missing ones.
   Local only, in its own folder.  Run:  npm test  (runs before the server test) */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
const dir = new URL("..", import.meta.url).pathname, DB = "lessonfollowup-teachers";
const box = mkdtempSync(join(tmpdir(), "lf-mig-"));
const wr = (to, ...a) => execFileSync("npx", ["wrangler", "d1", ...a, "--local", "--persist-to", join(box, to)], { cwd: dir, encoding: "utf8", env: { ...process.env, CI: "1" }, stdio: ["ignore", "pipe", "pipe"] });
const shape = (to) => {
  const t = JSON.parse(wr(to, "execute", DB, "--json", "--command", "SELECT m.name AS t, p.name AS c, p.type AS y, p.\"notnull\" AS n, p.dflt_value AS d FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type = 'table' AND m.name NOT LIKE 'sqlite_%' AND m.name NOT LIKE '_cf%' AND m.name NOT LIKE 'd1_%' ORDER BY 1, 2"))[0].results;
  const i = JSON.parse(wr(to, "execute", DB, "--json", "--command", "SELECT name FROM sqlite_master WHERE type = 'index' AND name NOT LIKE 'sqlite_%' ORDER BY 1"))[0].results;
  return JSON.stringify([t, i], null, 1);
};
try {
  wr("new", "execute", DB, "--file=schema.sql");
  assert.match(wr("new", "migrations", "list", DB), /No migrations to apply/, "schema.sql does not name every file in migrations/");
  /* the live database as it was after migration 013: schema.sql without the later lines */
  const s = readFileSync(join(dir, "schema.sql"), "utf8"), cut = s.indexOf("-- migration 015");
  assert.ok(cut > 0);
  writeFileSync(join(box, "old.sql"), s.slice(0, cut));
  wr("old", "execute", DB, "--file=" + join(box, "old.sql"));
  wr("old", "execute", DB, "--file=migrations-already-run.sql");
  wr("old", "migrations", "apply", DB);
  assert.equal(shape("old"), shape("new"), "an updated database differs from a new one");
  console.log("  ✓ migrations: a new and an updated database are the same (" + readdirSync(join(dir, "migrations")).length + " files)");
} finally { rmSync(box, { recursive: true, force: true }); }
