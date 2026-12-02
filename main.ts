// The Key Fob Trap: the spare is locked inside the car it opens.
// A key fob dies, and the one thing that could fix it — the spare —
// sits locked inside the very car it opens. Two beats, one object, and
// the line ends on the punch word "opens". Straight-faced and believable:
// fob batteries die, and spares live in cars. The gate below enforces
// the competition's one-line, at-most-140-chars rule before anything
// is written. No field line uses a key fob, a dead key, a spare key, or
// any locked-out trap — the nearest families (smart lock, badge reader,
// lift) are saturated and were avoided.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My key fob died, and the spare is locked inside the car it opens.";

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} chars outside the 1-140 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
