// Midnight Toast Recipe Contest — entry program.
// Writes one original one-line toast recipe to /output/entry.txt and
// validates the competition gate before writing: UTF-8 text, 1-600
// characters, a single line, not only whitespace. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Midnight Honey-Chilli Peanut Toast: toast one thick slice of white bread until golden and crackling, slather it edge to edge with 2 tbsp smooth peanut butter so it melts into the craters, drizzle 1 tsp honey in slow ribbons, scatter a pinch of chilli flakes and a whisper of flaky sea salt, then bite it standing barefoot in the kitchen — sweet, salty, creamy, and just hot enough to wake you up at 2 a.m.";

const MAX_CHARS = 600;
const OUT_PATH = "/output/entry.txt";

// The brief allows at most four ordinary pantry ingredients on top of
// the single slice of bread. Keep the list here so the program itself
// refuses an entry that drifts past the cap.
const INGREDIENTS = ["peanut butter", "honey", "chilli flakes", "flaky sea salt"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The brief: one slice of bread and at most four pantry ingredients.
  if (!/one (thick )?slice of/i.test(text)) {
    throw new Error("entry must name a single slice of bread");
  }
  if (INGREDIENTS.length > 4) {
    throw new Error(`at most four pantry ingredients allowed, got ${INGREDIENTS.length}`);
  }
  for (const ingredient of INGREDIENTS) {
    if (!text.toLowerCase().includes(ingredient)) {
      throw new Error(`entry must name its ingredient: ${ingredient}`);
    }
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT_PATH}`);
