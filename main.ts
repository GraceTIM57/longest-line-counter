import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(`${inDir}/${name}`);

let max = 0;
let count = 0;
let start = 0;
let i = buf.indexOf(10, start);
while (i !== -1) {
  const len = i - start;
  if (len > max) {
    max = len;
    count = 1;
  } else if (len === max) {
    count++;
  }
  start = i + 1;
  i = buf.indexOf(10, start);
}
if (start < buf.length) {
  const len = buf.length - start;
  if (len > max) {
    max = len;
    count = 1;
  } else if (len === max) {
    count++;
  }
}

writeFileSync(`${outDir}/${name.slice(0, -3)}.out`, `${max} ${count}\n`);
