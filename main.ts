// Two-Sentence Horror — a program that writes exactly two sentences of
// horror fiction to /output/entry.txt.
//
// The story is fixed text: the program's job is to deliver it exactly,
// deterministically, with no trailing commentary.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Every night this week, my daughter has drawn the same tall man standing at the foot of her bed. " +
  "This morning she told me he finally introduced himself — as me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
