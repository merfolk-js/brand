// Says whether vendor/mermaid-lint/favicon.svg still matches mermaid-lint's
// own logo on its main branch. When it doesn't, copy the new file over, update
// scripts/sister.mjs until `pnpm test` passes, and rebuild.
//
//   pnpm check:upstream
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const URL =
  'https://raw.githubusercontent.com/jasonworden/mermaid-lint/main/packages/core/assets/favicon.svg';
const local = join(dirname(fileURLToPath(import.meta.url)), '../vendor/mermaid-lint/favicon.svg');

const response = await fetch(URL);
if (!response.ok) {
  console.error(`upstream: ${URL} answered ${response.status}`);
  process.exit(2);
}
if ((await response.text()) !== readFileSync(local, 'utf8')) {
  console.error(
    'upstream: mermaid-lint has a new favicon.svg. Copy it to vendor/mermaid-lint/, then update scripts/sister.mjs until `pnpm test` passes.',
  );
  process.exit(1);
}
console.log('upstream: vendor/mermaid-lint/favicon.svg matches mermaid-lint main');
