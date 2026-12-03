import fs from 'node:fs';
import path from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(
  path.join(outputDir, 'entry.txt'),
  'My deadline moved up so often it got promoted; now it declines my meeting invites.',
  'utf8',
);
