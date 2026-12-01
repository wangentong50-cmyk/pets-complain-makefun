// A pet complains about its human, in one line.
// Fed at 6 a.m. sharp on weekdays, then the human sleeps in on weekends
// as if a stomach runs on their calendar. It does not.
import { mkdirSync, writeFileSync } from "node:fs";

const complain = (): string =>
  "My human feeds me at 6 a.m. on the dot, then sleeps in on weekends like my stomach runs on their calendar instead of mine.";

const line = complain();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
