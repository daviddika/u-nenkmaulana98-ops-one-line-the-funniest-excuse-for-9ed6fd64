// daviddika/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64
//
// A domestic dispute with a robot vacuum, settled in one line.
// The excuse itself lives in entry.txt beside this file; this
// program carries it to /output, or to $MAKEFUN_OUTPUT_DIR when
// that is set, after checking the house gate for this bounty:
// non-blank, a single line, and 1 to 200 characters. Node.js 22
// standard library only, no network, no clock, nothing random,
// so both sandbox runs deliver identical bytes — custody of the
// right shoe included.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 200;
const here = dirname(fileURLToPath(import.meta.url));
const excuse = readFileSync(join(here, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`the Roomba refuses to ship: ${reason}`);
  process.exit(1);
}

if (!excuse) refuse("the excuse never made it into the file");
if (excuse.includes("\n") || excuse.includes("\r")) {
  refuse("a one-line excuse arrived wearing several lines");
}
if ([...excuse].length > LIMIT) {
  refuse(`${[...excuse].length} characters, over the ${LIMIT} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse, "utf8");
console.log(
  `filed ${[...excuse].length} characters of excuse at ${destination}`,
);
