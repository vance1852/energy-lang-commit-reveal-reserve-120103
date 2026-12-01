import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("两个世界同一观测且旧端活跃前缀锁定。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.equal(records.worlds.b.band,records.worlds.c.band);
  assert.notEqual(records.worlds.b.inflow,records.worlds.c.inflow);
  assert.equal(records.events[0].liveId,records.events[6].liveId);
});
