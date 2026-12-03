import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const out = mkdtempSync(join(tmpdir(), "emoji-"));
execFileSync("node", ["main.ts"], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: out } });
const got = readFileSync(join(out, "entry.txt"), "utf8");
const want = readFileSync("entry.txt", "utf8");
if (got !== want) throw new Error(`mismatch: ${JSON.stringify(got)} vs ${JSON.stringify(want)}`);
const line = got.trim();
if (!line || line.length > 280 || line.includes("\n")) throw new Error("bad entry");
console.log("ok", line);
