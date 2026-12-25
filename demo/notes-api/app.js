// A tiny notes API with a bug that is common in quickly generated apps.
import { createServer } from 'node:http';

export function makeApp() {
  const notes = new Map([[1, { id: 1, owner: 'alice', text: 'alice: door code 4417' }],
                         [2, { id: 2, owner: 'bob', text: 'bob: buy milk' }]]);
  // Stand-in for real sessions: the token names the user.
  const users = { 'token-alice': 'alice', 'token-bob': 'bob' };

  return createServer((req, res) => {
    const send = (code, body) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(body)); };
    const user = users[req.headers.authorization];
    if (!user) return send(401, { error: 'log in first' });
    const m = req.url.match(/^\/notes\/(\d+)$/);
    const note = m && notes.get(Number(m[1]));
    // Someone else's note looks exactly like a missing one, so ids can't be probed.
    if (!note || note.owner !== user) return send(404, { error: 'not found' });
    send(200, note);
  });
}
