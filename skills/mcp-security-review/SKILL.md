---
name: mcp-security-review
description: Review Model Context Protocol (MCP) server definitions, permissions, read-only hints, and startup token tax before deployment.
---

# MCP Security Review

1. Inventory every configured MCP server and estimate startup token overhead.
2. Confirm destructive/mutating tools are either disabled or explicitly gated behind `allowTools` and read-only credentials.
3. Check for plaintext secrets in `env` or `args` arrays.
4. Recommend audit logging and rate/budget caps (`mcp-safeproxy`) for production servers.
