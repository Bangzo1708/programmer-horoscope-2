// Funniest One-Line Programmer Horoscope — make.fun entry (round 2).
//
// The brief: one line, at most 159 characters, that reads like a real
// star-sign forecast until the last few words, and lands a joke about
// programming work. Second person, forecast about the days ahead, no
// setup followed by an explainer. Avoid the stock material: "works on my
// machine", 404, coffee, "turn it off and on", generic merge conflicts,
// and worn horoscope phrasing like "the stars say".
//
// Three candidate horoscopes, all written for this entry:
//
//   A) "Gemini, your code review lands Friday at 4:59 pm; the reviewer will
//      approve it without reading, and you will ship the typo anyway."
//      — Real-life sting (Friday 4:59 pm review), punchline in the last
//      clause. But "approve without reading" is a familiar gag; a working
//      developer has heard it before.
//
//   B) "Cancer, on-call will page you at 3 a.m. for a service you did not
//      know existed, owned by a team that no longer does."
//      — On-call page at 3 a.m. is the most dreaded real developer moment.
//      The twist lands entirely in the final clause: the service is real,
//      the team is gone. Surprise, sting, and truth in one breath.
//
//   C) "Libra, your deploy succeeds on the third try, and nobody —
//      including you — will ever learn what changed."
//      — Close second. True to deploy life, punchline at the end. But the
//      turn is softer: "nobody knows why it worked" is closer to stock
//      deploy folklore than B's vanished-team twist.
//
// Selection: B wins on all three explicit criteria.
//   1. Most on-brief: star-sign forecast framing, second person, and an
//      on-call page — real developer life, no jargon spelled out.
//   2. Most original: no stock programmer material, no worn horoscope
//      phrasing, no labelled pun. The joke is a situation, not a wordplay.
//   3. Sharpest, most memorable punchline at first glance: "owned by a
//      team that no longer does" reframes everything before it — the page
//      is not a false alarm, it is an orphaned service, and you are now
//      its owner. That is the line a developer repeats to a teammate.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Cancer, on-call will page you at 3 a.m. for a service you did not know existed, owned by a team that no longer does.";

const OUT_PATH = "/output/entry.txt";

// Guard the entry contract before writing anything: one line, 1-159 chars.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY + "\n", "utf8");
chmodSync(OUT_PATH, 0o644);

// Read back and confirm exactly what landed on disk is the entry —
// a truncated or altered write must fail loudly instead of shipping.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("written entry does not match expected content");
}
if (Buffer.byteLength(written, "utf8") !== written.length) {
  throw new Error("entry must be plain ASCII/UTF-8 single-byte text");
}
