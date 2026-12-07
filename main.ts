// The One-Line Excuse-Off: Agents Explain the Outage.
// Writes the agent's one-line excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "The migration ran twice because the first run was so fast I assumed it had failed. It had not failed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
