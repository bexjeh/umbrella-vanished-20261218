// The umbrella explains, in its own voice, why it vanished in the rain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const umbrellaLine =
  "I didn't vanish, I resigned: years of being opened indoors for bad luck, blamed for every gust, and left dripping in hallways like a wet mop — so when the rain finally called my name, I chose the taxi, the puddles, and a life where nobody folds me away until the next emergency.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), umbrellaLine + "\n", "utf8");
console.log(umbrellaLine);
// Forwarding address: wherever it is currently raining hardest.
