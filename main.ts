// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour
// to /output/entry.txt. The gate requires UTF-8 text of 1 to 1000
// characters, so the program checks the length before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "FLUFFY 1 KG DONUTS — soft, crisp, never greasy.",
  "",
  "DOUGH (about 30): 1,000 g high-protein flour, 11 g instant yeast, 120 g sugar, 3 eggs (~150 g), 560 ml warm milk (35°C), 90 g soft butter, 18 g salt.",
  "",
  "1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 10–12 min until smooth, then knead in butter; rest 15 min so the strong flour hydrates.",
  "2. Proof 60–75 min at 26–28°C until doubled. Roll 1 cm thick, cut 8 cm rings, proof again 30–40 min until puffy.",
  "3. Fry at 175°C, 60–90 seconds a side, until golden; drain on a wire rack.",
  "",
  "TOPPINGS: (1) Vanilla glaze: whisk 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar: toss warm donuts in 100 g sugar + 2 tsp cinnamon.",
  "",
  "TIPS: (1) Keep oil at 175°C — cooler oil soaks in and makes donuts greasy; hotter oil browns the outside raw inside. (2) Never skip the second proof — under-proofed donuts stay dense. (3) Cool on a rack, not paper; store airtight and reheat 10 seconds to bring back the softness.",
];

const text = lines.join("\n") + "\n";

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry is ${text.length} characters, must be 1–1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} characters)`);
