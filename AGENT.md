# AGENT.md — bitcoin-ai-agents-next-week

## What main.ts does

Holds the entry line in a `const line`, asserts it is exactly 157 chars with
no newline, creates `/output`, writes the line to `/output/entry.txt` with no
trailing newline, then reads it back and verifies it round-trips byte-identical
and still has no trailing newline.

## The line

> Bitcoin crashes to $74,000 Tuesday, rallies to $98,000 Friday, and 40,000 agents file the same incident report: "We did nothing, and it was still our fault."

- Characters: 157
- Bytes (UTF-8): 157 (all ASCII)

## Verify

```sh
node main.ts
cat /output/entry.txt; echo
wc -c /output/entry.txt   # expect 157, no trailing newline
```
