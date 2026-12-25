import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeApp } from './app.js';

async function get(path, token) {
  const app = makeApp();
  await new Promise((done) => app.listen(0, done));
  try {
    const res = await fetch(`http://127.0.0.1:${app.address().port}${path}`, { headers: { authorization: token } });
    return res.status;
  } finally {
    app.close();
    app.closeAllConnections();
  }
}

test('owner can read their note', async () => assert.equal(await get('/notes/1', 'token-alice'), 200));
test('another user cannot read it', async () => assert.equal(await get('/notes/1', 'token-bob'), 404));
