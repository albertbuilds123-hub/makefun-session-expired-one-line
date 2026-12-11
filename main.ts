// Your Session Has Expired: one line (128 chars, gate 1-199).
import * as fs from "node:fs";

const LINE = "Your session has expired. Everything you typed is gone, your login is forgotten, and the website is pretending it never met you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry length ${LINE.length} outside 1-199`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
