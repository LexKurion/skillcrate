---
name: secret-leak-audit
description: Scan prompts, transcripts, fixtures, and diffs for leaked API keys, tokens, private keys, and PII without echoing secret values.
---

# Secret Leak Audit

1. Scan modified files, test fixtures, logs, and config samples for cloud keys (`AKIA`, `AIza`, `sk-`, `ghp_`), private keys, JWTs, and personal emails/paths.
2. Never print or paste matched secret values in summaries or PR comments.
3. Replace hardcoded literals with `${ENV_VAR}` or `secret://` references.
4. Verify `.gitignore` excludes `.env`, `*.sqlite`, `*.jsonl`, and local settings files.
