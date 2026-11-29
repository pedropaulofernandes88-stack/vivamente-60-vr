import { mkdir, readdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
// Explicit frontend directories and file types keep repository/server files out of hosting.
export async function buildDemo(destination = path.join(root, 'dist')) {
  let count = 0;
  for (const [source, target] of [['web', ''], ['modules/shared', 'modules/shared'], ['modules/danger-detect', 'modules/danger-detect'], ['modules/scene-voice', 'modules/scene-voice']]) {
    const output = path.join(destination, target);
    await mkdir(output, { recursive: true });
    for (const entry of await readdir(path.join(root, source), { withFileTypes: true })) {
      if (!entry.isFile() || !/\.(html|css|js|svg)$/.test(entry.name)) continue;
      await copyFile(path.join(root, source, entry.name), path.join(output, entry.name));
      count++;
    }
  }
  return { directory: destination, files: count };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await buildDemo()));
}
