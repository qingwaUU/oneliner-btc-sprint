import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Bitcoin holds the $41,541 flash-crash low and reclaims $47,500 by Monday, because the $3.8 billion liquidation flush cleared leverage, not conviction.`;

const text = ENTRY;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
