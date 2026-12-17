// Optional maintainer check. Run from the repository root with bun tools/validate.ts.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const read = (path: string) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" }).split("\0");
let links = 0;
for (const path of files.filter(name => name.endsWith(".md"))) {
  for (const match of read(path).matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].split("#")[0];
    if (!target || /^https?:\/\//.test(target)) continue;
    assert.ok(existsSync(resolve(dirname(path), decodeURIComponent(target))), `${path}: ${target}`);
    links++;
  }
}

const references: Buffer[] = [];
for (const name of ["setup-skill-library", "fetch-skill-library"]) {
  const root = `.management/${name}`;
  const header = /^---\nname: ([^\n]+)\ndescription: ([^\n]+)\n---\n/.exec(read(root + "/SKILL.md"));
  assert.ok(header);
  assert.equal(header[1], name);
  assert.ok(header[2].trim().length > 0 && header[2].length <= 1024);
  references.push(readFileSync(root + "/references/DISCOVERY.md"));
}
assert.ok(references[0].equals(references[1]));
const descriptor = read("LIBRARY.md");
assert.match(descriptor, /^---\nformat: 1\nindex: INDEX\.md\ncatalog: CATALOG\.md\n---/);
const appended = read("CATALOG.md").trimEnd() + "\n| sample-1 | sample | sample/ | local | Unknown | Unreviewed |";
assert.match(appended, /\| --- [^\n]+\n\| sample-1 /);
assert.match(read("INDEX.md"), /direct child categories and skills/);
console.log(`Passed: ${links} local Markdown links, two skill headers, identical discovery references, starter descriptor, flat index and catalog insertion.`);
