import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "By late 2027, I expect a major agent marketplace to make AI agents post Bitcoin bonds they forfeit for cheating, locking up over 1,000 BTC.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error("entry must be 1-200 characters");
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  for (const required of ["2027", "AI agents", "Bitcoin"]) {
    if (!text.includes(required)) {
      throw new Error(`entry must mention ${required}`);
    }
  }
}

assertGate(forecast);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
