// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// One complete donut recipe for 1 kg of high-protein flour: exact amounts,
// kneading / proofing / frying with times and temperatures, two glazes,
// and three fail-proof tips. Deterministic, stdlib only, no network,
// no reads outside this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: a complete recipe, written for a beginner to follow
// and a judge to picture eating. Every required element is in here:
// flour 1 kg, yeast, sugar, eggs, milk, butter, salt; kneading (10 min),
// proofing (60 + 30 min at 26C), frying (170C, 90 s a side); two glazes;
// three tips (oil temperature, flour on the board, eating fresh).
const ENTRY =
  "High-protein donuts — 1 kg flour, 18 donuts\n\nWhisk 1 kg high-protein flour, 14 g instant yeast, 90 g sugar and 12 g salt. Warm 480 ml whole milk to 40°C, whisk in 4 eggs and 80 g melted butter, then knead 10 minutes until smooth and just tacky. Cover and proof 60 minutes at 26°C until doubled. Roll 1.5 cm thick, cut 8 cm rings, proof 30 minutes more. Fry in oil at 170°C, 90 seconds a side, until deep gold. Drain on a rack — never paper, which steams them soggy.\n\nTwo glazes: (1) Brown-butter maple — 60 g brown butter, 120 g icing sugar, 3 tbsp maple syrup. (2) Dark chocolate — 150 g dark chocolate, 40 g butter, a pinch of flaky salt.\n\nThree rules: hold the oil at 170°C — cooler and they drink grease, hotter and they burn raw inside. Don't over-flour the board; extra flour makes them tough. Eat within 4 hours; next day, warm 8 seconds.";

// Kit gate (competition.yaml): UTF-8 text, 1-1000 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
const chars = [...ENTRY];
const blank = ENTRY.trim() === "";
if (chars.length < 1 || chars.length > 1000 || blank) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-1000 chars, non-blank).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated recipe.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error(
    `entry mismatch after write: wrote ${JSON.stringify(ENTRY)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
  process.exit(1);
}

console.log(`wrote ${chars.length} characters to ${outPath} (verified)`);
