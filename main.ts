// Both Nods Delivered — one-line excuse for forgetting to reply.
// Writes the entry sentence to /output/entry.txt for the make.fun gate.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I read your text, nodded twice at my phone like we were on a call, and walked away fully convinced both nods had been delivered.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
