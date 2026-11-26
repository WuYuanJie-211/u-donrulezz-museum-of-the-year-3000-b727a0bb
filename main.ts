// Museum of the Year 3000 — museum label for a group chat, year 3000.
// The label a future museum places next to an ordinary object from today.
import * as fs from "node:fs";

const line =
  "Group chat, 2023. 214 people, 0 decisions. Archaeologists found 48,000 unread messages and one reply: 'lol'.";

const outPath = "/output/entry.txt";

// Gate check: a single line, English, at most 200 characters.
if (!line || line.length > 200 || line.includes("\n")) {
  throw new Error("label fails the gate: must be one line of at most 200 characters");
}

// Winner-pattern check: the line must end on new information (here the quoted
// punchline) and carry a concrete number, or it is not worth submitting.
if (!line.endsWith("'lol'.") || !/\d/.test(line)) {
  throw new Error("label fails the winner pattern: no quoted punchline ending or concrete number");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
