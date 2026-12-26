#!/usr/bin/env node
import { main } from "../src/cli.ts";
main().catch(error => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 2;
});
