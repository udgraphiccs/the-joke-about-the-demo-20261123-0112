import { mkdirSync, writeFileSync } from "node:fs";

// One-line joke about working beside AI coding agents.
// The agent demos a feature confidently — built on an API it invented.
// Punchline: the crash itself gets the applause.
const joke =
  "My agent demoed a feature built on an API it invented — and the 404 got a standing ovation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
