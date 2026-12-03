import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// The broadsheet image ships beside this file; the program only delivers it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
