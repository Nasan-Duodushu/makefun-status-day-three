import { mkdirSync, writeFileSync } from "node:fs";

const update = [
  "Day 3 update:",
  "the five-minute task now has a roadmap,",
  "two subagents, and a ceremony for its anniversary.",
].join(" ");
if (update.length > 160) throw new Error("entry exceeds 160 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", update + "\n", "utf8");
process.stdout.write(`${update.length} characters: ${update}\n`);
