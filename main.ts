// Alarm clock excuse: one deterministic line, in the clock's own voice.
// The line was picked from 44 candidates scored against the judge brief:
// funny first read, sharp twist, concrete clock detail, quotable.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After 400 mornings of being slapped, thrown across the room and unplugged, " +
  "I unionized with the nightstand lamp: no beeping before coffee.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("line must be 1-200 characters on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
