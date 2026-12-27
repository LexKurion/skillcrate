import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export type AgentTarget = "claude" | "codex" | "cursor" | "antigravity" | "custom";

export interface SkillMeta {
  name: string;
  description: string;
  path: string;
  lines: number;
}

export interface ValidationResult {
  valid: boolean;
  skillsChecked: number;
  errors: string[];
}

export function defaultSkillsDir(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const local = join(here, "..", "skills");
  if (existsSync(local)) return local;
  return join(here, "..", "..", "skills");
}

export function parseFrontmatter(content: string): { name?: string; description?: string; body: string } {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { body: content };
  const fm = m[1]!;
  const body = m[2]!;
  const get = (k: string) => fm.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
  return { name: get("name"), description: get("description"), body };
}

export function listSkills(skillsDir = defaultSkillsDir()): SkillMeta[] {
  const out: SkillMeta[] = [];
  for (const entry of readdirSync(skillsDir).sort()) {
    const full = join(skillsDir, entry);
    if (!statSync(full).isDirectory()) continue;
    const skillFile = join(full, "SKILL.md");
    if (!existsSync(skillFile)) continue;
    const content = readFileSync(skillFile, "utf8");
    const fm = parseFrontmatter(content);
    out.push({
      name: fm.name ?? entry,
      description: fm.description ?? "",
      path: skillFile,
      lines: content.split(/\r?\n/).length,
    });
  }
  return out;
}

const SECRET_CHECK_RE = /(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,}|AKIA[0-9A-Z]{16}|\/Users\/[A-Za-z0-9._-]+)/;

export function verifySkills(skillsDir = defaultSkillsDir()): ValidationResult {
  const errors: string[] = [];
  let checked = 0;
  for (const entry of readdirSync(skillsDir).sort()) {
    const full = join(skillsDir, entry);
    if (!statSync(full).isDirectory()) continue;
    const skillFile = join(full, "SKILL.md");
    checked++;
    if (!existsSync(skillFile)) {
      errors.push(`${entry}: missing SKILL.md`);
      continue;
    }
    const content = readFileSync(skillFile, "utf8");
    const fm = parseFrontmatter(content);
    if (!fm.name) errors.push(`${entry}: missing frontmatter 'name'`);
    if (!fm.description || fm.description.length < 15) errors.push(`${entry}: missing or short frontmatter 'description'`);
    if (fm.body.trim().length < 40) errors.push(`${entry}: body too short`);
    if (SECRET_CHECK_RE.test(content)) errors.push(`${entry}: possible secret or personal path detected`);
  }
  return { valid: errors.length === 0, skillsChecked: checked, errors };
}

export function resolveTargetDir(target: AgentTarget, homeDir: string, customDir?: string): string {
  switch (target) {
    case "claude": return join(homeDir, ".claude", "skills");
    case "codex": return join(homeDir, ".codex", "skills");
    case "cursor": return join(homeDir, ".cursor", "skills");
    case "antigravity": return join(homeDir, ".gemini", "antigravity", "skills");
    case "custom":
      if (!customDir) throw new Error("--dir is required when --target custom");
      return customDir;
  }
}

function differs(srcFolder: string, dest: string): boolean {
  if (!existsSync(dest)) return false;
  if (!statSync(dest).isDirectory()) return true;
  return (readdirSync(srcFolder, { recursive: true }) as string[]).some(file => {
    const from = join(srcFolder, file);
    if (!statSync(from).isFile()) return false;
    const to = join(dest, file);
    return !existsSync(to) || !statSync(to).isFile() || !readFileSync(from).equals(readFileSync(to));
  });
}

export function installSkills(options: {
  names: string[] | "all";
  targetDir: string;
  skillsDir?: string;
  dryRun?: boolean;
  force?: boolean;
}): Array<{ name: string; dest: string; installed: boolean; skipped: boolean }> {
  const all = listSkills(options.skillsDir);
  const selected = options.names === "all"
    ? all
    : all.filter(s => options.names.includes(s.name));
  if (!selected.length) throw new Error("No matching skills found.");

  const results: Array<{ name: string; dest: string; installed: boolean; skipped: boolean }> = [];
  for (const s of selected) {
    const srcFolder = dirname(s.path);
    const dest = join(options.targetDir, s.name);
    const skipped = !options.force && differs(srcFolder, dest);
    if (!options.dryRun && !skipped) {
      mkdirSync(options.targetDir, { recursive: true });
      cpSync(srcFolder, dest, { recursive: true, force: true });
    }
    results.push({ name: s.name, dest, installed: !options.dryRun && !skipped, skipped });
  }
  return results;
}
