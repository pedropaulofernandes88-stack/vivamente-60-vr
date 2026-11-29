import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, stat, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buildDemo } from '../scripts/build-demo.mjs';

test('pacote público inclui atividades e módulos sem servidor ou arquivos do repositório', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'vivamente-build-'));
  try {
    await buildDemo(directory);
    for (const name of ['index.html','app.js','theme.css','preferences.js','modules/danger-detect/model.js','modules/scene-voice/app.js','modules/shared/speech.js']) {
      assert.ok((await stat(path.join(directory,name))).isFile());
    }
    assert.match(await readFile(path.join(directory,'index.html'),'utf8'), /theme.css/);
    for (const name of ['server.mjs','.git','tests','README.md']) {
      await assert.rejects(stat(path.join(directory,name)), {code:'ENOENT'});
    }
  } finally { await rm(directory, { recursive: true, force: true }); }
});
