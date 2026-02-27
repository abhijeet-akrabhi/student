const { chromium } = require('playwright');
const assert = require('node:assert');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Navigate to the API documentation page
    await page.goto('http://localhost:4003');

    // Check for the title
    const title = await page.title();
    assert.strictEqual(title, 'SimpleCRUD API');

    // Check for key elements
    const heading = await page.textContent('h1');
    assert.strictEqual(heading, 'SimpleCRUD API');

    // Check for the GET endpoint card
    const getEndpoint = await page.textContent('.card .method.get');
    assert.strictEqual(getEndpoint, 'GET');

    // Check for the POST endpoint card
    const postEndpoint = await page.textContent('.card .method.post');
    assert.strictEqual(postEndpoint, 'POST');

    // Take a screenshot
    await page.screenshot({ path: 'verification/api_docs.png', fullPage: true });

    console.log('Verification script completed successfully.');
  } catch (err) {
    console.error('Verification failed:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
