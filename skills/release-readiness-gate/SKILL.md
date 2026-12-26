---
name: release-readiness-gate
description: Verify tests, clean git status, documentation, license, CI status, and tagged release notes before shipping.
---

# Release Readiness Gate

1. Confirm `git status` is clean and no temporary artifacts (`.DS_Store`, logs, builds) are tracked.
2. Run typecheck, build, and full unit test suite on a clean install.
3. Verify README examples match actual CLI flags and exit codes.
4. Confirm version bump, MIT license, CI green badge, and changelog/release notes.
