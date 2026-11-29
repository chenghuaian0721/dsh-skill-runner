import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { mountClient } from 'dsh-plugin-toolkit/testkit';

const here = path.dirname(fileURLToPath(import.meta.url));

test('panel renders with the English tool name and Chinese UI copy', async () => {
  const panel = await mountClient({
    file: path.join(here, '..', 'client.js'),
    slot: 'main',
  });
  const text = panel.text();
  console.log('RENDERED >>>', JSON.stringify(text).slice(0, 220));
  assert.match(text, /Skill Launcher/);
  assert.equal(panel.query('input').getAttribute('placeholder'), '搜索技能名或说明…');
  await panel.unmount();
});
