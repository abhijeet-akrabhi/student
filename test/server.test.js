const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

// We will require the app after modifying server.js to export it.
// For now, we'll assume it exports 'app'.
const app = require('../server');

test('GET / should return 200 and HTML documentation', async (t) => {
  const server = http.createServer(app);

  await new Promise((resolve) => {
    server.listen(0, () => {
      const port = server.address().port;
      const baseUrl = `http://localhost:${port}`;

      fetch(baseUrl)
        .then(async (res) => {
            assert.strictEqual(res.status, 200);
            const text = await res.text();
            assert.match(text, /SimpleCRUD API/);
            assert.match(text, /<html/);
            resolve();
        })
        .finally(() => server.close());
    });
  });
});

test('GET /student should return 500 when DB is down', async (t) => {
    const server = http.createServer(app);

    await new Promise((resolve) => {
      server.listen(0, () => {
        const port = server.address().port;
        const baseUrl = `http://localhost:${port}`;

        fetch(`${baseUrl}/student`)
          .then(async (res) => {
              // We expect 500 because the DB is not reachable in this environment
              assert.strictEqual(res.status, 500);
              const json = await res.json();
              assert.strictEqual(json.status, 'error');
              resolve();
          })
          .finally(() => server.close());
      });
    });
  });
