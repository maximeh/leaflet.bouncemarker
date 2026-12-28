// Test framework shared by the test pages. run.js reads window.testResults.
const tests = [];

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const results = [];

function test(name, fn) {
  tests.push({ name, fn });
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

function assertEquals(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message || `Expected ${expected}, got ${actual}`);
  }
}

function assertClose(actual, expected, tolerance, message) {
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error(message || `Expected ${expected} ± ${tolerance}, got ${actual}`);
  }
}

async function runTests() {
  const output = document.getElementById('test-output');
  const summary = document.getElementById('summary');

  let passed = 0;
  let failed = 0;

  for (const { name, fn } of tests) {
    const testDiv = document.createElement('div');
    testDiv.className = 'test';

    try {
      await fn();
      testDiv.className += ' pass';
      testDiv.textContent = `✓ ${name}`;
      passed++;
      results.push({ name, status: 'pass' });
    } catch (error) {
      testDiv.className += ' fail';
      testDiv.textContent = `✗ ${name}: ${error.message}`;
      failed++;
      results.push({ name, status: 'fail', error: error.message });
    }

    output.appendChild(testDiv);
  }

  // Add summary
  const total = passed + failed;
  summary.className = 'summary ' + (failed === 0 ? 'pass' : 'fail');
  summary.textContent = `${passed}/${total} tests passed`;

  // Expose results for Playwright
  window.testResults = {
    total,
    passed,
    failed,
    results
  };
}
