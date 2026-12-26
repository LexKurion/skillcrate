---
name: zero-dep-node-ts
description: Design and refactor Node.js 22+ TypeScript CLI tools with zero runtime dependencies using built-in APIs.
---

# Zero-Dep Node.js TypeScript

1. Prefer Node.js built-ins: `node:sqlite`, `node:test`, `node:crypto`, `node:http`, `node:fs`, and native `fetch`.
2. Enable `strict: true`, `erasableSyntaxOnly: true`, and `verbatimModuleSyntax: true` in `tsconfig.json`.
3. Avoid shipping `dist/` or `node_modules/` in git; keep a reproducible `package-lock.json`.
4. Add a minimal GitHub Actions matrix for Node 22 and 24 running `npm ci`, `typecheck`, `build`, and `test`.
