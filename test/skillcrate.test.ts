import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { installSkills, listSkills, resolveTargetDir, verifySkills } from "../src/index.ts";

test("bundles 6 valid cross-agent skills", () => {
  const skills = listSkills();
  assert.equal(skills.length, 6);
  const check = verifySkills();
  assert.equal(check.valid, true, check.errors.join("; "));
  assert.equal(check.skillsChecked, 6);
});

test("verifySkills catches missing frontmatter and personal paths", () => {
  const dir = mkdtempSync(join(tmpdir(), "skillcrate-bad-"));
  mkdirSync(join(dir, "bad"), { recursive: true });
  writeFileSync(join(dir, "bad", "SKILL.md"), "No frontmatter here /Users/someone/secret");
  const check = verifySkills(dir);
  assert.equal(check.valid, false);
  assert.ok(check.errors.length >= 2);
});

test("installSkills supports dry-run and real installation", () => {
  const dest = mkdtempSync(join(tmpdir(), "skillcrate-dest-"));
  const dry = installSkills({ names: ["postgres-lock-guard"], targetDir: dest, dryRun: true });
  assert.equal(dry[0]!.installed, false);
  assert.equal(existsSync(join(dest, "postgres-lock-guard", "SKILL.md")), false);

  const real = installSkills({ names: "all", targetDir: dest, dryRun: false });
  assert.equal(real.length, 6);
  assert.equal(existsSync(join(dest, "mcp-security-review", "SKILL.md")), true);
});

test("resolveTargetDir maps agent targets accurately", () => {
  assert.ok(resolveTargetDir("claude", "/home/u").endsWith(".claude/skills"));
  assert.ok(resolveTargetDir("codex", "/home/u").endsWith(".codex/skills"));
  assert.ok(resolveTargetDir("cursor", "/home/u").endsWith(".cursor/skills"));
  assert.ok(resolveTargetDir("antigravity", "/home/u").endsWith(".gemini/antigravity/skills"));
});
