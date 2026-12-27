<p align="center">
  <img src="https://raw.githubusercontent.com/LexKurion/.github/main/assets/icons/skillcrate.svg" width="76" height="76" alt="SkillCrate icon" />
</p>

<h1 align="center">SkillCrate</h1>

<p align="center">Open cross-agent skill pack (`SKILL.md` for Claude Code, Codex, Cursor & Antigravity) with a zero-dependency installer & validator CLI.</p>

<p align="center">
  <a href="https://github.com/LexKurion/skillcrate/actions/workflows/ci.yml"><img src="https://github.com/LexKurion/skillcrate/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://www.npmjs.com/package/@lexkurion/skillcrate"><img src="https://img.shields.io/npm/v/@lexkurion/skillcrate?style=flat-square&color=0ea5e9" alt="npm" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-10b981?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Node-%3E%3D22.18-1d4ed8?style=flat-square&logo=node.js&logoColor=white" alt="Node >=22.18" />
  <img src="https://img.shields.io/badge/Dependencies-0%20runtime-0f172a?style=flat-square" alt="Zero Dependencies" />
  <a href="https://github.com/sponsors/lexkurion"><img src="https://img.shields.io/badge/Sponsor-LexKurion-ea4aaa?style=flat-square&logo=githubsponsors&logoColor=white" alt="Sponsor LexKurion" /></a>
</p>

---


### Run instantly with `npx`

```bash
npx -y @lexkurion/skillcrate list
```

## Included Skills (6)

| Skill | Purpose |
| :--- | :--- |
| `postgres-lock-guard` | Audit SQL migrations for locking DDL & rewrite zero-downtime |
| `secret-leak-audit` | Scan prompts, fixtures & diffs without echoing secret values |
| `mcp-security-review` | Review MCP permissions, read-only hints & startup token tax |
| `zero-dep-node-ts` | Build Node 22+ TypeScript CLIs using built-in APIs only |
| `release-readiness-gate` | Verify tests, clean git status, docs & release notes |
| `multi-agent-handoff` | Produce concise, redacted cross-agent handoff summaries |

## Quickstart

```bash
npm install
npm run build

node dist/bin/skillcrate.js list
node dist/bin/skillcrate.js verify
node dist/bin/skillcrate.js install --all --target claude --dry-run
node dist/bin/skillcrate.js install --all --target antigravity
# A skill you have edited is skipped; --force overwrites it
node dist/bin/skillcrate.js install --all --target claude --force
```

---

## Part of the LexKurion Open-Source Suite

Built by **[LexKurion Technology](https://lexkurion.com)** — zero-dependency, MIT-licensed production infrastructure.

- Browse all 18 tools: **[github.com/LexKurion](https://github.com/LexKurion)** · **[lexkurion.com/open-source.html](https://lexkurion.com/open-source.html)**
- Live zero-server workbench: **[lexkurion.com/lab.html](https://lexkurion.com/lab.html)**
- Back ongoing maintenance: **[GitHub Sponsors](https://github.com/sponsors/lexkurion)**
