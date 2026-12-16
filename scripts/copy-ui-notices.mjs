import { copyFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const uiRoot = path.resolve(path.dirname(require.resolve('@inspectr/ui')), '..');
const destination = path.join(appRoot, 'dist', 'third-party', 'inspectr-ui');
const notices = [
  ['LICENSE', 'LICENSE.txt'],
  ['THIRD_PARTY_NOTICES.md', 'THIRD_PARTY_NOTICES.md'],
  ['src/assets/fonts/IBM-Plex-Sans-LICENSE.txt', 'IBM-Plex-Sans-LICENSE.txt'],
  ['src/assets/fonts/JetBrains-Mono-LICENSE.txt', 'JetBrains-Mono-LICENSE.txt']
];

await mkdir(destination, { recursive: true });
for (const [source, name] of notices) {
  await copyFile(path.join(uiRoot, source), path.join(destination, name));
}
