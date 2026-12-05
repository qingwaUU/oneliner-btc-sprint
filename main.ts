// Rapid BTC Call Sprint — one-line Bitcoin price call.
// The call: the flash-crash low holds, leverage is flushed, price reclaims.
// Writes the entry sentence to the harness output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const low = "$41,541";
const target = "$47,500";
const flush = "$3.8 billion";

const entry =
  "Bitcoin holds the " + low + " flash-crash low and reclaims " + target +
  " by Monday, because the " + flush +
  " liquidation flush cleared leverage, not conviction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
