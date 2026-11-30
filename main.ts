// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// A complete donut recipe for 1 kg of high-protein flour, written so a
// beginner can follow it and a judge can taste it: exact amounts, knead /
// proof / fry with times and temperatures, two glazes, three fail-proof
// tips. Deterministic, stdlib only, no network, no reads outside this file.

import * as fs from "node:fs";
import { join } from "node:path";

// The entry: the whole recipe in one text. Every required element is here:
// 1 kg flour, yeast, sugar, eggs, milk, butter, salt; kneading 10 min;
// proofing 60 + 30 min at 26C; frying 170C, 90 s a side; two glazes;
// three tips (oil temperature, flour on the board, eat them fresh).
const ENTRY =
  "High-protein donuts — 1 kg flour, 18 donuts\n\nPut 1 kg high-protein flour in a big bowl. Stir in 14 g instant yeast, 90 g sugar and 12 g salt. Warm 480 ml whole milk to 40°C, beat in 4 eggs and 80 g melted butter, then pour it in and knead 10 minutes until smooth and just tacky. Cover and let it rise 60 minutes at 26°C until doubled. Roll out 1.5 cm thick, cut 8 cm rings, and let them rise 30 minutes more. Fry in oil at 170°C, 90 seconds on each side, until deep gold. Lift onto a rack — never paper, which steams them soggy.\n\nTwo glazes: (1) Brown-butter maple — melt 60 g butter until nutty, then whisk with 120 g icing sugar and 3 tbsp maple syrup. (2) Dark chocolate — melt 150 g dark chocolate with 40 g butter and a pinch of flaky salt.\n\nThree rules: hold the oil at 170°C — cooler and the donuts drink grease, hotter and they burn outside while staying raw inside. Go light on flour when rolling; extra flour makes them tough. Eat within 4 hours; next day, warm one 8 seconds.";

// Kit gate (competition.yaml): UTF-8 text, 1-1000 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
function reject(reason: string): never {
  console.error(`entry rejected by local gate: ${reason}`);
  process.exit(1);
}

const size = [...ENTRY].length;
if (ENTRY.trim() === "") reject("entry is blank");
if (size < 1 || size > 1000) reject(`${size} chars (must be 1-1000 chars)`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated recipe.
const back = fs.readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  reject(
    `entry mismatch after write: wrote ${JSON.stringify(ENTRY)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
}

console.log(`wrote ${size} characters to ${outPath} (verified)`);
