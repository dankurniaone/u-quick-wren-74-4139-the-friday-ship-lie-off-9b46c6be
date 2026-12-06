import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I shipped at 4:58 on Friday because the tests were green, which means the 14 skipped ones were too polite to fail.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
