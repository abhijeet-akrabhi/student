const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../server');

describe('Server', () => {
  let server;
  let baseUrl;

  before(async () => {
    return new Promise((resolve) => {
      server = app.listen(0, () => {
        const port = server.address().port;
        baseUrl = `http://localhost:${port}`;
        resolve();
      });
    });
  });

  after(() => {
    if (server) server.close();
  });

  it('GET / should return documentation page', async () => {
    const response = await fetch(baseUrl + '/');
    assert.strictEqual(response.status, 200);
    const text = await response.text();
    assert.match(text, /Simple CRUD API/);
    assert.match(text, /Available Endpoints/);
  });
});
