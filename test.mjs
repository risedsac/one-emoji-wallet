import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const out = mkdtempSync(join(tmpdir(), "emoji-"));
const result = spawnSync(process.execPath, ["main.ts"], {
  cwd: new URL(".", import.meta.url),
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
  encoding: "utf8",
});
assert.equal(result.status, 0, result.stderr);
const written = readFileSync(join(out, "entry.txt"), "utf8");
const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
assert.equal(written, entry);
assert.equal([...written.trim()].length, 1);
console.log("ok", written.trim());
