import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";

const script = resolve("scripts/check-rules.mjs");
// Built in parts so that this file does not break the rule it tests.
const site = ["petfinder", "my"].join(".");
const brand = ["PetFinder", "my"].join(".");
const header = ["Type", "Name", "Age", "Breed1", "Breed2"].join(",");

let repo;

beforeEach(() => {
  repo = mkdtempSync(join(tmpdir(), "pawday-rules-"));
  execFileSync("git", ["init", "--quiet"], { cwd: repo });
});

afterEach(() => rmSync(repo, { recursive: true, force: true }));

function write(path, content) {
  mkdirSync(dirname(join(repo, path)), { recursive: true });
  writeFileSync(join(repo, path), content);
}

function checkRules(files) {
  for (const [path, content] of Object.entries(files)) write(path, content);
  execFileSync("git", ["add", "--all"], { cwd: repo });
  return spawnSync(process.execPath, [script], { cwd: repo, encoding: "utf8" });
}

test.each([
  ["a CSV file", { "ml/invented.csv": "a,b\n1,2\n" }],
  ["CSV rows under another name", { "ml/notes.txt": `${header}\n` }],
  ["a photo named like the dataset", { "public/0a1b2c3d4-1.jpg": "x" }],
  ["a photo without credit", { "public/bruno.jpg": "x" }],
  ["a file over 1 MB", { "ml/big.json": "x".repeat(1024 * 1024 + 1) }],
  ["a site link in code", { "app/a.js": `fetch("https://www.${site}/x")` }],
  ["a bare host in code", { "app/a.js": `const host = "${site}";` }],
  ["a mixed-case link", { "app/a.js": `fetch("https://${brand}")` }],
])("rejects %s", (_, files) => {
  const result = checkRules(files);

  expect(result.stderr).toContain(Object.keys(files)[0]);
  expect(result.status).toBe(1);
});

test.each([
  ["a link in Markdown", { "README.md": `https://www.${site}` }],
  ["the blocks in .claude", { ".claude/settings.json": `"${site}"` }],
  ["the name in a text", { "messages/en.json": `"Not a ${brand} product"` }],
  ["a file of exactly 1 MB", { "ml/model.json": "x".repeat(1024 * 1024) }],
  [
    "a credited photo",
    { "public/bruno.jpg": "x", "public/CREDITS.md": "bruno.jpg: author" },
  ],
])("accepts %s", (_, files) => {
  const result = checkRules(files);

  expect(result.stderr).toBe("");
  expect(result.status).toBe(0);
});

test("checks the staged content, not the file on disk", () => {
  checkRules({ "app/a.js": `fetch("https://${site}")` });
  write("app/a.js", "// fixed, but not staged\n");

  const result = spawnSync(process.execPath, [script], { cwd: repo });

  expect(result.status).toBe(1);
});
