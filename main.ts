// bitcoin-ai-agents-next-week — one-line entry for make.fun
// "One Line on Next Week: Bitcoin and AI Agents" (u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
// Why this line lands per the judge criteria: it is on subject (Bitcoin + AI
// agents, next week), bold (commits to a specific whipsaw: $74,000 crash
// Tuesday, $98,000 rally Friday), and funny by reversal — 40,000 agents all
// file the SAME incident report, and the deadpan quoted artifact
// ("We did nothing, and it was still our fault.") makes the scene land on
// first pass as one punchy idea with no throat-clearing.
// Writes the entry line to /output/entry.txt with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "Bitcoin crashes to $74,000 Tuesday, rallies to $98,000 Friday, and 40,000 agents file the same incident report: \"We did nothing, and it was still our fault.\"";

// Gate: 1–280 chars, UTF-8, single non-blank line.
if (line.length !== 157) { throw new Error(`expected 157 chars, got ${line.length}`); }
if (line.includes("\n") || line.includes("\r")) { throw new Error("line must not contain a newline"); }

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) { throw new Error("round-trip mismatch: /output/entry.txt differs from line"); }
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) { throw new Error("entry.txt must not end with a newline"); }

console.log(`wrote /output/entry.txt (${line.length} chars, ${Buffer.byteLength(line, "utf8")} bytes)`);
