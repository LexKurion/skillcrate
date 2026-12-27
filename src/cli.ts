import { homedir } from "node:os";
import { installSkills, listSkills, resolveTargetDir, verifySkills, type AgentTarget } from "./index.ts";

const BOOLEAN_FLAGS = new Set(["json", "help", "h", "all", "dry-run", "force"]);

function parseArgs(args: string[]) {
  const positional: string[] = [];
  const flags = new Map<string, string | true>();
  for (let i = 0; i < args.length; i++) {
    const a = args[i]!;
    if (!a.startsWith("--")) { positional.push(a); continue; }
    const eq = a.indexOf("=");
    if (eq > 2) flags.set(a.slice(2, eq), a.slice(eq + 1));
    else if (!BOOLEAN_FLAGS.has(a.slice(2)) && args[i + 1] && !args[i + 1]!.startsWith("--")) flags.set(a.slice(2), args[++i]!);
    else flags.set(a.slice(2), true);
  }
  return { positional, flags };
}

export async function main(args = process.argv.slice(2)): Promise<void> {
  const { positional, flags } = parseArgs(args);
  const cmd = positional[0] ?? "list";
  if (cmd === "help" || flags.has("help") || flags.has("h")) {
    process.stdout.write(
      "Usage:\n" +
      "  skillcrate list [--json]\n" +
      "  skillcrate verify [dir]\n" +
      "  skillcrate install <name...|--all> --target claude|codex|cursor|antigravity|custom [--dir path] [--dry-run] [--force]\n"
    );
    return;
  }
  if (cmd === "list") {
    const rows = listSkills();
    if (flags.has("json")) process.stdout.write(`${JSON.stringify(rows, null, 2)}\n`);
    else for (const s of rows) process.stdout.write(`${s.name.padEnd(24)} ${s.description}\n`);
    return;
  }
  if (cmd === "verify") {
    const res = verifySkills(positional[1]);
    if (flags.has("json")) process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
    else {
      process.stdout.write(`Checked ${res.skillsChecked} skill(s): ${res.valid ? "OK" : "FAILED"}\n`);
      for (const e of res.errors) process.stdout.write(`  ! ${e}\n`);
    }
    if (!res.valid) process.exitCode = 1;
    return;
  }
  if (cmd === "install") {
    const target = (typeof flags.get("target") === "string" ? flags.get("target") : "claude") as AgentTarget;
    const customDir = typeof flags.get("dir") === "string" ? (flags.get("dir") as string) : undefined;
    const names = flags.has("all") ? "all" : positional.slice(1);
    if (names !== "all" && !names.length) throw new Error("Specify skill names or --all.");
    const results = installSkills({
      names,
      targetDir: resolveTargetDir(target, homedir(), customDir),
      dryRun: flags.has("dry-run"),
      force: flags.has("force"),
    });
    for (const r of results) {
      if (r.skipped) process.stdout.write(`Skipped ${r.name} -> ${r.dest} (exists and differs; use --force to overwrite)\n`);
      else process.stdout.write(`${r.installed ? "Installed" : "Dry-run"} ${r.name} -> ${r.dest}\n`);
    }
    return;
  }
  throw new Error(`Unknown command: ${cmd}`);
}
