/**
 * Playwright test runner for Leaflet BounceMarker
 * Runs integration tests in a real browser and reports results
 */

const { chromium } = require('playwright');
const path = require('path');

const TEST_PAGES = ['integration.test.html', 'esm.test.html'];

/**
 * Load one test page, print its results and return its failure count.
 */
async function runTestPage(page, testPage) {
  await page.goto(`file://${path.join(__dirname, testPage)}`);
  await page.waitForFunction(() => window.testResults !== undefined, { timeout: 30000 });
  const results = await page.evaluate(() => window.testResults);

  console.log(`${testPage}:`);
  console.log('='.repeat(50));

  for (const result of results.results) {
    const symbol = result.status === 'pass' ? '✓' : '✗';
    const color = result.status === 'pass' ? '\x1b[32m' : '\x1b[31m';
    const reset = '\x1b[0m';

    console.log(`${color}${symbol} ${result.name}${reset}`);
    if (result.error) {
      console.log(`  ${result.error}`);
    }
  }

  console.log('='.repeat(50));
  console.log(`\n${results.passed}/${results.total} tests passed`);

  if (results.failed > 0) {
    console.log(`\n${results.failed} test(s) failed`);
  }
  console.log('');

  return results.failed;
}

async function runTests() {
  console.log('Starting Leaflet BounceMarker tests...\n');

  // Launch browser
  // ESM test pages import modules over file://, which Chrome blocks by default.
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Listen for console messages
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.error('Browser error:', msg.text());
    }
  });

  try {
    let failed = 0;
    for (const testPage of TEST_PAGES) {
      failed += await runTestPage(page, testPage);
    }

    await browser.close();

    // Exit with appropriate code
    process.exit(failed > 0 ? 1 : 0);

  } catch (error) {
    console.error('Test runner error:', error);
    await browser.close();
    process.exit(1);
  }
}

runTests();
