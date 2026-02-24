#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("dashboard")
  .description(
    "Unified HTML dashboard aggregating status, reports, and events",
  )
  .version("0.1.0");

program
  .command("build")
  .description("Regenerate the dashboard HTML")
  .action(() => {
    console.log("dashboard build: not yet implemented");
  });

program
  .command("open")
  .description("Build and open in browser")
  .action(() => {
    console.log("dashboard open: not yet implemented");
  });

program
  .command("status")
  .description("Show last build time and stats")
  .action(() => {
    console.log("dashboard status: not yet implemented");
  });

program
  .command("init")
  .description("Install Claude Code skill")
  .action(() => {
    console.log("dashboard init: not yet implemented");
  });

program.parse();
