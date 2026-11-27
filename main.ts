import { mkdirSync, writeFileSync } from "node:fs";

// One-line autocorrect fail: the slip (raise -> raisin) is clear and
// surprising, and the twist is a real consequence landing on the boss.
const LINE =
  "I texted my boss 'I need a raise' \u2014 autocorrect sent 'I need a raisin' and he gave me a fruit basket.";

mkdirSync("/output", { recursive: true });

// Gate mirror: the sealed scorer requires 1-199 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
